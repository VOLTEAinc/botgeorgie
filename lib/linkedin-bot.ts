import puppeteer, { Browser, Page } from 'puppeteer';
import { addLog } from './database';

export interface LinkedInCredentials {
  email: string;
  password: string;
}

export interface JobSearchParams {
  keywords: string;
  location?: string;
  experienceLevel?: string;
  jobType?: string;
  limit?: number;
}

export interface LinkedInJob {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  postedDate: string;
}

export class LinkedInBot {
  private browser: Browser | null = null;
  private page: Page | null = null;
  private isLoggedIn = false;

  async initialize() {
    try {
      this.browser = await puppeteer.launch({
        headless: true,
        args: [
          '--no-sandbox',
          '--disable-setuid-sandbox',
          '--disable-dev-shm-usage',
          '--disable-accelerated-2d-canvas',
          '--disable-gpu',
        ],
      });
      
      this.page = await this.browser.newPage();
      await this.page.setViewport({ width: 1280, height: 800 });
      
      // Set user agent to avoid detection
      await this.page.setUserAgent(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      );
      
      addLog('info', 'LinkedIn bot initialized');
      return true;
    } catch (error) {
      addLog('error', 'Failed to initialize LinkedIn bot', JSON.stringify(error));
      throw error;
    }
  }

  async login(credentials: LinkedInCredentials): Promise<boolean> {
    if (!this.page) {
      throw new Error('Bot not initialized');
    }

    try {
      await this.page.goto('https://www.linkedin.com/login', {
        waitUntil: 'networkidle2',
      });

      // Wait for login form
      await this.page.waitForSelector('#username', { timeout: 10000 });
      
      // Enter credentials
      await this.page.type('#username', credentials.email, { delay: 100 });
      await this.page.type('#password', credentials.password, { delay: 100 });
      
      // Click login button
      await this.page.click('button[type="submit"]');
      
      // Wait for navigation
      await this.page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 15000 });
      
      // Check if login was successful
      const currentUrl = this.page.url();
      this.isLoggedIn = currentUrl.includes('feed') || currentUrl.includes('mynetwork');
      
      if (this.isLoggedIn) {
        addLog('info', 'Successfully logged in to LinkedIn');
      } else {
        addLog('error', 'LinkedIn login failed - check credentials');
      }
      
      return this.isLoggedIn;
    } catch (error) {
      addLog('error', 'LinkedIn login error', JSON.stringify(error));
      return false;
    }
  }

  async searchJobs(params: JobSearchParams): Promise<LinkedInJob[]> {
    if (!this.page || !this.isLoggedIn) {
      throw new Error('Bot not logged in');
    }

    const jobs: LinkedInJob[] = [];
    const limit = params.limit || 25;

    try {
      // Build search URL
      const searchUrl = new URL('https://www.linkedin.com/jobs/search/');
      searchUrl.searchParams.set('keywords', params.keywords);
      if (params.location) {
        searchUrl.searchParams.set('location', params.location);
      }
      searchUrl.searchParams.set('f_AL', 'true'); // Easy Apply filter
      
      await this.page.goto(searchUrl.toString(), { waitUntil: 'networkidle2' });
      
      // Wait for job listings
      await this.page.waitForSelector('.jobs-search__results-list', { timeout: 10000 });
      
      // Scroll to load more jobs
      await this.autoScroll();
      
      // Extract job listings
      const jobElements = await this.page.$$('.job-card-container');
      
      for (let i = 0; i < Math.min(jobElements.length, limit); i++) {
        try {
          const jobElement = jobElements[i];
          
          const title = await jobElement.$eval('.job-card-list__title', el => el.textContent?.trim() || '');
          const company = await jobElement.$eval('.job-card-container__company-name', el => el.textContent?.trim() || '');
          const location = await jobElement.$eval('.job-card-container__metadata-item', el => el.textContent?.trim() || '');
          const link = await jobElement.$eval('a', el => el.getAttribute('href') || '');
          
          // Extract job ID from URL
          const jobIdMatch = link.match(/\/jobs\/view\/(\d+)/);
          const jobId = jobIdMatch ? jobIdMatch[1] : `job_${Date.now()}_${i}`;
          
          // Click to get description
          await jobElement.click();
          await this.delay(2000);
          
          let description = '';
          try {
            await this.page.waitForSelector('.jobs-description', { timeout: 5000 });
            description = await this.page.$eval('.jobs-description', el => el.textContent?.trim() || '');
          } catch (e) {
            description = 'Description not available';
          }
          
          jobs.push({
            id: jobId,
            title,
            company,
            location,
            description: description.substring(0, 2000), // Limit description length
            url: link.startsWith('http') ? link : `https://www.linkedin.com${link}`,
            postedDate: new Date().toISOString(),
          });
          
          await this.delay(1000); // Delay between jobs
        } catch (error) {
          console.error('Error extracting job:', error);
          continue;
        }
      }
      
      addLog('info', `Found ${jobs.length} jobs on LinkedIn`);
      return jobs;
    } catch (error) {
      addLog('error', 'Error searching jobs', JSON.stringify(error));
      return jobs;
    }
  }

  async applyToJob(jobUrl: string, coverLetter: string): Promise<boolean> {
    if (!this.page || !this.isLoggedIn) {
      throw new Error('Bot not logged in');
    }

    try {
      await this.page.goto(jobUrl, { waitUntil: 'networkidle2' });
      
      // Look for Easy Apply button
      const easyApplyButton = await this.page.$('button.jobs-apply-button');
      
      if (!easyApplyButton) {
        addLog('warning', 'Easy Apply not available for this job');
        return false;
      }
      
      await easyApplyButton.click();
      await this.delay(2000);
      
      // Handle multi-step application form
      let continueButton = await this.page.$('button[aria-label="Continue to next step"]');
      let submitButton = await this.page.$('button[aria-label="Submit application"]');
      
      let steps = 0;
      const maxSteps = 5;
      
      while (steps < maxSteps && (continueButton || submitButton)) {
        // Fill cover letter if available
        const coverLetterField = await this.page.$('textarea[name="cover-letter"]');
        if (coverLetterField && coverLetter) {
          await coverLetterField.type(coverLetter, { delay: 50 });
        }
        
        if (submitButton) {
          // Final step - submit
          await submitButton.click();
          await this.delay(3000);
          addLog('info', 'Application submitted successfully');
          return true;
        }
        
        if (continueButton) {
          await continueButton.click();
          await this.delay(2000);
        }
        
        // Check for next buttons
        continueButton = await this.page.$('button[aria-label="Continue to next step"]');
        submitButton = await this.page.$('button[aria-label="Submit application"]');
        steps++;
      }
      
      addLog('warning', 'Could not complete application - manual review required');
      return false;
    } catch (error) {
      addLog('error', 'Error applying to job', JSON.stringify(error));
      return false;
    }
  }

  private async autoScroll() {
    if (!this.page) return;
    
    await this.page.evaluate(async () => {
      await new Promise<void>((resolve) => {
        let totalHeight = 0;
        const distance = 100;
        const timer = setInterval(() => {
          const scrollHeight = document.body.scrollHeight;
          window.scrollBy(0, distance);
          totalHeight += distance;

          if (totalHeight >= scrollHeight - window.innerHeight) {
            clearInterval(timer);
            resolve();
          }
        }, 100);
      });
    });
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.page = null;
      this.isLoggedIn = false;
      addLog('info', 'LinkedIn bot closed');
    }
  }
}

export default LinkedInBot;
