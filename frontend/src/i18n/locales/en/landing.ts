export default {
  batchImageGuide: {
    title: 'Batch Image Generation',
    description: 'Submit multiple prompts in one job and download the generated images when complete'
  },
  // Home Page
  home: {
    desk: {
      navTools: "Tools",
      navRoute: "How it works",
      navCosts: "Cost & usage",
      navSetup: "Setup",
      workTitle: "See the work inside your terminal",
      workIntro: "Pick a tool to follow a task from the first prompt to the final output.",
      example: "Illustrative demo",
      claudeTask: "Track down a failing test",
      claudeBody: "A test expects two records and gets one. Follow the failing assertion to the missing boundary case.",
      claudePrompt: "Why is the last day missing from the report?",
      claudeResult: "The upper bound excludes the last day of the month.",
      codexTask: "Turn a change into a patch",
      codexBody: "An empty list throws an error. Ask Codex to change one branch and inspect the diff and test result.",
      codexPrompt: "Return zero for an empty list and test that branch.",
      codexResult: "The patch handles an empty list and preserves the existing behavior for other inputs.",
      apiTask: "Get a machine-readable result",
      apiBody: "Turn an error message into named fields that the next step in your script can read.",
      apiPrompt: "Extract the error type and retry advice as JSON.",
      apiResult: "The script can read error and retryable to decide whether to try again.",
      result: "Outcome",
      routeTitle: "From keystroke to model response",
      routeIntro: "Select a stop on the request path to see what happens there.",
      client: "Client",
      group: "Key group",
      modelNode: "Model",
      reply: "Response",
      clientInfo: "Claude Code sends the message and model name to the configured gateway URL with your key.",
      groupInfo: "The gateway identifies the key’s group. That group governs the available models, routing and billing rules.",
      modelNodeInfo: "The gateway uses the requested model and group configuration to forward the request to an available upstream.",
      replyInfo: "The response arrives in the same terminal. You can then inspect the tokens and cost for this call in your dashboard.",
      priceTitle: "What goes into the cost of a call?",
      priceIntro: "Adjust any token count to see its share of the total. Input counts uncached tokens. Cache reads are counted separately.",
      teaching: "Teaching rates · illustrative only",
      unit: "USD per million tokens",
      estimate: "Example total",
      breakdown: "Cost breakdown",
      receiptIntro: "A long context, a generated patch and a short JSON reply have different cost profiles. Open a bill to check its token counts, teaching rates and subtotals.",
      duration: "Duration",
      billDetail: "Itemized bill",
      count: "Quantity (tokens)",
      subtotal: "Subtotal (USD)",
      receiptRate: "Rate (USD / million tokens)",
      uncached: "Uncached input",
      generated: "Output",
      cached: "Cache reads",
      setupFile: "Configuration file",
      faqTitle: "Before your first request",
      faqClient: "What changes in my existing client?",
      faqClientBody: "Open Use Key on your API keys page and copy the address and key for the group. For Claude Code, set ANTHROPIC_BASE_URL and ANTHROPIC_AUTH_TOKEN, then launch the client from that terminal.",
      faqGroup: "Why select a group when creating a key?",
      faqGroupBody: "Identify the protocol your client uses. Claude Code uses Anthropic Messages and Codex uses OpenAI Responses. Choose a key group that supports both that protocol and your intended model.",
      faqPrice: "Where can I see models and actual prices?",
      faqPriceBody: "When the model plaza is available, select a model and check the input, output and cache rates for its group. Check the currency, pricing unit and any group multiplier. Some instances require sign-in.",
      faqUsage: "How do I verify a call’s usage?",
      faqUsageBody: "Note the time and model, then open Usage in your dashboard. Narrow the time range and filter by key or model to find the call.",
      sendDemo: 'Send a test',
      demoHint: 'Local demo · no credits used',
      demoSending: 'Demo · sending request',
      demoDone: 'Demo result · 200 OK, reply received',

      lead: "One API",
      toolsLine: "for multiple models",
      description: "Investigate a failing test in Claude Code, write a patch in Codex, or call a model through its native API. Check the tokens and cost of each request in your dashboard.",
      viewExamples: 'View setup examples',
      register: 'Create an account',
      setupTitle: 'Connect your coding tools',
      setupNote: 'Choose your client to see where its settings go and which API format it uses.',
      selectTool: 'Choose a setup guide',
      native: 'Native API',
      claudeGuide: 'Create a key in an Anthropic group and select Claude Code under Use Key. Set these environment variables to your gateway URL and key, then run claude in that terminal.',
      codexGuide: 'Create a key in an OpenAI group and select Codex under Use Key. Save the full configuration for your authentication mode and restart Codex. These fields identify the API in your configuration.',
      yourKey: 'Your group API key',
      openKeys: 'Manage API keys',
      pricing: 'Models and pricing',
      pricingNote: 'Choose a model and group in the model plaza to see its input, output and cache rates.',
      groupNote: 'Available models and charges depend on your key’s group. Check the group’s billing details before connecting.',
      signInPricing: 'Sign in to view pricing',
      usage: 'Inside a single request',
      sample: 'Example record',
      model: 'Model',
      input: 'Input tokens',
      output: 'Output tokens',
      cache: 'Cache read tokens',
      cost: 'Request cost',
      startTitle: 'Make your first request',
      createKey: 'Create a key',
      configure: 'Configure your tool',
      inspect: 'Inspect the first call',
      siteUrl: "YOUR_SITE_URL",
      urlHint: "Replace YOUR_SITE_URL with the gateway address provided on your API keys page.",
      chooseExample: "Choose a sample bill",
      claudeBill: "The test context is reused, so cache reads outnumber new input tokens.",
      gptBill: "A short change request produces a longer patch. Output accounts for most of this bill.",
      geminiBill: "Two fields are extracted from a single log line, with little input or output.",
      faqClientMore: "For Codex, set the provider URL in ~/.codex/config.toml. Save the complete configuration for the authentication mode shown on the keys page, restart Codex and send a short prompt.",
      faqGroupMore: "Groups can have different billing settings for the same model. Check the group name and billing notes before copying the key. After switching groups, check which key your client is actually sending.",
      faqPriceMore: "If rates are private, consult this instance’s documentation or sign in to read the group details. The three examples here use teaching rates. Check your usage record for the actual charge.",
      faqUsageMore: "Compare the input, output and cache-read counts with the cost breakdown and amount charged. For a discrepancy, check the model, the key’s group and whether the quantities and rates use the same units.",
      faqFailure: "What should I check if my first request fails?",
      faqFailureBody: "Check the address and model name against the keys page, including whether /v1 appears twice. Retry with the minimal example and keep the status code and error message.",
      faqFailureMore: "For a 401, check the key and whether your client loaded the new configuration. For a 403, inspect group permissions. For a 429, read the rate-limit or quota message before retrying.",
      faqCache: "Why are cache reads billed separately?",
      faqCacheBody: "A model service can reuse context it has already processed. Cache hits may have their own read rate. The model and group settings determine when that rate applies.",
      faqCacheMore: "The sample bills count uncached input and cache reads separately. Divide each count by one million and multiply by its rate, then add the output subtotal to verify the total.",
      usageLink: "Open usage records",
      registerNote: 'Create an account to connect your first coding tool.',
    },
    mainNavigation: 'Main navigation',
    navHome: 'Home',
    navExamples: 'API Examples',
    navFeatures: 'Features',
    navProtocols: 'Protocols',
    navComparison: 'Compare',
    navQuickstart: 'Quick Start',
    authStory: 'Manage API keys, usage and quotas in {siteName}.',
    connectionDiagram: 'API connection flow',
    requestStep: 'API request',
    requestStepDetail: 'Apps and tools',
    gatewayStep: 'Unified gateway',
    gatewayStepDetail: '{siteName} API key',
    modelStep: 'Model providers',
    modelStepDetail: 'Route requests by protocol',
    viewOnGithub: 'View on GitHub',
    viewDocs: 'View Documentation',
    docs: 'Docs',
    switchToLight: 'Switch to Light Mode',
    switchToDark: 'Switch to Dark Mode',
    dashboard: 'Dashboard',
    login: 'Login',
    getStarted: 'Get Started',
    goToDashboard: 'Go to Dashboard',
    apiExample: 'API request example',
    copyRequest: 'Copy request body',
    gatewayBadge: 'Unified AI API Gateway',
    gatewayTitle: 'One API',
    gatewayTitleAccent: 'Use every model',
    gatewayNote: 'Copy the example and send it with the Anthropic, OpenAI, or Gemini protocol to call the models already connected to your key.',
    // User-focused value proposition
    heroSubtitle: 'One Key, All AI Models',
    heroDescription: 'Call Claude, GPT, Gemini, and more through one gateway. Manage API keys, usage, and quotas in one place.',
    tags: {
      subscriptionToApi: 'Subscription to API',
      stickySession: 'Session Persistence',
      realtimeBilling: 'Pay As You Go'
    },
    // Pain points section
    painPoints: {
      title: 'Sound Familiar?',
      items: {
        expensive: {
          title: 'High Subscription Costs',
          desc: 'Paying for multiple AI subscriptions that add up every month'
        },
        complex: {
          title: 'Account Chaos',
          desc: 'Managing scattered accounts and API keys across different platforms'
        },
        unstable: {
          title: 'Service Interruptions',
          desc: 'Single accounts hitting rate limits and disrupting your workflow'
        },
        noControl: {
          title: 'No Usage Control',
          desc: "Can't track where your money goes or limit team member usage"
        }
      }
    },
    // Solutions section
    solutions: {
      title: 'We Solve These Problems',
      subtitle: 'Three simple steps to stress-free AI access'
    },
    features: {
      title: 'Gateway features',
      subtitle: 'Centralize key management, upstream pool routing, and real-time quota controls in one gateway.',
      unifiedGateway: 'One-Click Access',
      unifiedGatewayDesc: 'Get a single API key to call all connected AI models. No separate applications needed.',
      multiAccount: 'Always Reliable',
      multiAccountDesc: 'Smart routing across multiple upstream accounts with automatic failover. Say goodbye to errors.',
      balanceQuota: 'Pay What You Use',
      balanceQuotaDesc: 'Usage-based billing with quota limits. Full visibility into team consumption.'
    },
    // Comparison section
    comparison: {
      title: 'Why Choose Us?',
      headers: {
        feature: 'Comparison',
        official: 'Official Subscriptions',
        us: 'Our Platform'
      },
      items: {
        pricing: {
          feature: 'Pricing',
          official: 'Fixed monthly fee, pay even if unused',
          us: 'Pay only for what you use'
        },
        models: {
          feature: 'Model Selection',
          official: 'Single provider only',
          us: 'Switch between models freely'
        },
        management: {
          feature: 'Account Management',
          official: 'Manage each service separately',
          us: 'Unified key, one dashboard'
        },
        stability: {
          feature: 'Stability',
          official: 'Single account rate limits',
          us: 'Multi-account pool, auto-failover'
        },
        control: {
          feature: 'Usage Control',
          official: 'Not available',
          us: 'Quotas & detailed analytics'
        }
      }
    },
    providers: {
      title: 'Supported AI Models',
      description: 'One API, Multiple Choices',
      supported: 'Supported',
      soon: 'Soon',
      claude: 'Claude',
      gpt: 'GPT',
      gemini: 'Gemini',
      antigravity: 'Antigravity',
      pool: 'Account Pool',
      more: 'More'
    },
    // CTA section
    cta: {
      title: 'Ready to Get Started?',
      authTitle: 'Manage Your API Keys and Usage',
      description: 'Sign up now and get free trial credits to experience seamless AI access',
      guestDescription: 'Create an account to get one unified API key, call leading models from a single endpoint, and track every request.',
      authDescription: 'Open the console to inspect live request logs, configure quota limits, or issue new project keys.',
      button: 'Sign Up Free'
    },
    protocols: {
      title: 'Native Multi-Protocol Compatibility',
      subtitle: 'Keep your existing SDKs and developer tools—just update the base URL and authenticate with one key.',
      items: {
        anthropic: {
          name: 'Anthropic Messages',
          endpoint: '/v1/messages',
          desc: 'Works with Claude Code, Cursor, and official SDKs with full support for streaming, tool use, and cache accounting.'
        },
        openai: {
          name: 'OpenAI Responses & Chat',
          endpoint: '/v1/responses · /v1/chat/completions',
          desc: 'Compatible with Codex CLI, chat clients, and open-source agent frameworks across text and multimodal models.'
        },
        gemini: {
          name: 'Google Gemini',
          endpoint: '/v1beta/models/*:generateContent',
          desc: 'Native Gemini generation and streaming endpoints sharing unified quota controls and detailed request logs.'
        }
      }
    },
    workflow: {
      title: 'Connect in Three Steps',
      subtitle: 'From issuing keys to live usage observability, everything stays in one console.',
      steps: {
        createKey: {
          title: 'Create an API Key',
          desc: 'Generate keys per project or teammate with optional spend caps, rolling windows, and model scoping.'
        },
        configureClient: {
          title: 'Configure Base URL',
          desc: 'Point your SDK, IDE extension, or CLI to the gateway URL and keep standard protocol request payloads.'
        },
        observeUsage: {
          title: 'Auto-Route & Track Usage',
          desc: 'Requests load-balance across healthy upstream pools with live input, output, and cache token analytics.'
        }
      }
    },
    footer: {
      allRightsReserved: 'All rights reserved.'
    }
  },

  // Key Usage Query Page
  keyUsage: {
    title: 'API Key Usage',
    subtitle: 'Enter your API Key to view real-time spending and usage status',
    placeholder: 'sk-ant-mirror-xxxxxxxxxxxx',
    query: 'Query',
    querying: 'Querying...',
    privacyNote: 'Your Key is processed locally in the browser and will not be stored',
    dateRange: 'Date Range:',
    dateRangeToday: 'Today',
    dateRange7d: '7 Days',
    dateRange30d: '30 Days',
    dateRange90d: '90 Days',
    dateRangeCustom: 'Custom',
    apply: 'Apply',
    used: 'Used',
    detailInfo: 'Detail Information',
    tokenStats: 'Token Statistics',
    dailyDetail: 'Daily Detail',
    modelStats: 'Model Usage Statistics',
    // Table headers
    date: 'Date',
    model: 'Model',
    requests: 'Requests',
    inputTokens: 'Input Tokens',
    outputTokens: 'Output Tokens',
    cacheCreationTokens: 'Cache Creation',
    cacheReadTokens: 'Cache Read',
    cacheWriteTokens: 'Cache Write',
    totalTokens: 'Total Tokens',
    cost: 'Cost',
    // Status
    quotaMode: 'Key Quota Mode',
    walletBalance: 'Wallet Balance',
    // Ring card titles
    totalQuota: 'Total Quota',
    limit5h: '5-Hour Limit',
    limitDaily: 'Daily Limit',
    limit7d: '7-Day Limit',
    limitWeekly: 'Weekly Limit',
    limitMonthly: 'Monthly Limit',
    // Detail rows
    remainingQuota: 'Remaining Quota',
    expiresAt: 'Expires At',
    todayExpires: '(expires today)',
    daysLeft: '({days} days)',
    usedQuota: 'Used Quota',
    resetNow: 'Resetting soon',
    subscriptionType: 'Subscription Type',
    billingType: 'Billing Type',
    subscriptionExpires: 'Subscription Expires',
    // Usage stat cells
    todayRequests: 'Today Requests',
    todayInputTokens: 'Today Input',
    todayOutputTokens: 'Today Output',
    todayTokens: 'Today Tokens',
    todayCacheCreation: 'Today Cache Creation',
    todayCacheRead: 'Today Cache Read',
    todayCost: 'Today Cost',
    rpmTpm: 'RPM / TPM',
    totalRequests: 'Total Requests',
    totalInputTokens: 'Total Input',
    totalOutputTokens: 'Total Output',
    totalTokensLabel: 'Total Tokens',
    totalCacheCreation: 'Total Cache Creation',
    totalCacheRead: 'Total Cache Read',
    totalCost: 'Total Cost',
    avgDuration: 'Avg Duration',
    // Messages
    enterApiKey: 'Please enter an API Key',
    querySuccess: 'Query successful',
    queryFailed: 'Query failed',
    queryFailedRetry: 'Query failed, please try again later',
    noDailyUsage: 'No daily usage data',
  },

  // Setup Wizard
  setup: {
    title: 'Sub2API Setup',
    description: 'Configure your Sub2API instance',
    database: {
      title: 'Database Configuration',
      description: 'Connect to your PostgreSQL database',
      host: 'Host',
      port: 'Port',
      username: 'Username',
      password: 'Password',
      databaseName: 'Database Name',
      sslMode: 'SSL Mode',
      passwordPlaceholder: 'Password',
      ssl: {
        disable: 'Disable',
        require: 'Require',
        verifyCa: 'Verify CA',
        verifyFull: 'Verify Full'
      }
    },
    redis: {
      title: 'Redis Configuration',
      description: 'Connect to your Redis server',
      host: 'Host',
      port: 'Port',
      username: 'Username (optional)',
      password: 'Password (optional)',
      database: 'Database',
      usernamePlaceholder: 'Leave empty for default user',
      passwordPlaceholder: 'Password',
      enableTls: 'Enable TLS',
      enableTlsHint: 'Use TLS when connecting to Redis (public CA certs)'
    },
    admin: {
      title: 'Admin Account',
      description: 'Create your administrator account',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      passwordPlaceholder: 'Min 8 characters',
      confirmPasswordPlaceholder: 'Confirm password',
      passwordMismatch: 'Passwords do not match'
    },
    ready: {
      title: 'Ready to Install',
      description: 'Review your configuration and complete setup',
      database: 'Database',
      redis: 'Redis',
      adminEmail: 'Admin Email'
    },
    status: {
      testing: 'Testing...',
      success: 'Connection Successful',
      testConnection: 'Test Connection',
      installing: 'Installing...',
      completeInstallation: 'Complete Installation',
      completed: 'Installation completed!',
      redirecting: 'Redirecting to login page...',
      restarting: 'Service is restarting, please wait...',
      timeout: 'Service restart is taking longer than expected. Please refresh the page manually.'
    }
  },

  // Common
}
