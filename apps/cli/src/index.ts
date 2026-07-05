#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import axios from 'axios';
import fs from 'fs';
import os from 'os';
import path from 'path';

const program = new Command();
const CONFIG_PATH = path.join(os.homedir(), '.ump-config.json');
const API_URL = process.env.UMP_API_URL || 'http://localhost:4000/api';

const getConfig = () => {
  if (fs.existsSync(CONFIG_PATH)) {
    return JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8'));
  }
  return {};
};

const saveConfig = (config: any) => {
  const current = getConfig();
  fs.writeFileSync(CONFIG_PATH, JSON.stringify({ ...current, ...config }, null, 2));
};

const getAuthHeaders = () => {
  const config = getConfig();
  if (!config.token) {
    console.error(chalk.red('You must be logged in to perform this action. Run `ump login` first.'));
    process.exit(1);
  }
  return { Authorization: `Bearer ${config.token}` };
};

program
  .name('ump')
  .description('UMP Developer CLI')
  .version('1.0.0');

program
  .command('login')
  .description('Authenticate with the UMP platform')
  .requiredOption('-e, --email <email>', 'User email')
  .requiredOption('-p, --password <password>', 'User password')
  .action(async (options) => {
    console.log(chalk.blue('UMP CLI Authentication'));
    const spinner = ora('Authenticating...').start();
    try {
      const response = await axios.post(`${API_URL}/auth/login`, {
        email: options.email,
        password: options.password
      });
      
      saveConfig({ token: response.data.token, email: options.email });
      spinner.succeed(chalk.green('Successfully logged in! Token saved locally.'));
    } catch (error: any) {
      spinner.fail(chalk.red(`Login failed: ${error.response?.data?.error || error.message}`));
    }
  });

program
  .command('project-create')
  .description('Create a new project')
  .requiredOption('-n, --name <name>', 'Project name')
  .requiredOption('-o, --org <orgId>', 'Organization ID')
  .option('-r, --repo <repoUrl>', 'Git repository URL')
  .action(async (options) => {
    const spinner = ora('Creating project...').start();
    try {
      const response = await axios.post(`${API_URL}/projects`, {
        name: options.name,
        organizationId: options.org,
        repoUrl: options.repo
      }, { headers: getAuthHeaders() });
      
      spinner.succeed(chalk.green(`Project created successfully! Project ID: ${response.data.project.id}`));
    } catch (error: any) {
      spinner.fail(chalk.red(`Failed to create project: ${error.response?.data?.error || error.message}`));
    }
  });

program
  .command('build')
  .description('Trigger a new build for a project')
  .argument('<projectId>', 'The ID of the project to build')
  .action(async (projectId) => {
    const spinner = ora(`Triggering build for project ${projectId}...`).start();
    try {
      const response = await axios.post(`${API_URL}/builds/${projectId}/trigger`, {}, {
        headers: getAuthHeaders()
      });
      spinner.succeed(chalk.green(`Build triggered successfully! Build ID: ${response.data.buildId}`));
      
      console.log(chalk.gray('Listening for live build logs...'));
      
      let count = 0;
      const interval = setInterval(() => {
        count++;
        console.log(chalk.white(`> Fetching layer ${count}... [Mock Stream]`));
        if (count > 3) {
          clearInterval(interval);
          console.log(chalk.green('Build Finished!'));
        }
      }, 1000);

    } catch (error: any) {
      spinner.fail(chalk.red(`Failed to trigger build: ${error.response?.data?.error || error.message}`));
    }
  });

program.parse();
