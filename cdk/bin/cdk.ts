#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { ProductApiStack20251116214424 } from '../lib/cdk-stack';

const app = new cdk.App();
new ProductApiStack20251116214424(app, 'ProductApiStack20251116214424', {
  env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: process.env.CDK_DEFAULT_REGION 
  },
});
