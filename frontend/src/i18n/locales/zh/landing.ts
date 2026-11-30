export default {
  batchImageGuide: {
    title: '图片批量生成',
    description: '一次提交多条提示词，任务完成后可统一下载图片结果'
  },
  // Home Page
  home: {
    desk: {
      navTools: "工具",
      navRoute: "工作原理",
      navCosts: "费用与用量",
      navSetup: "接入",
      workTitle: "在你的终端里，完成这项任务",
      workIntro: "选一个熟悉的工具，看看从提出问题到得到结果，中间发生了什么。",
      example: "示例演示",
      claudeTask: "定位一条失败测试",
      claudeBody: "测试期望两条记录，却只得到一条。沿着失败断言找到遗漏的边界条件。",
      claudePrompt: "为什么月末的记录没有出现在报表里？",
      claudeResult: "定位到日期区间使用了开区间，月末当天被排除。",
      codexTask: "把修改变成补丁",
      codexBody: "空列表被当作错误处理。让 Codex 改动一个分支，再查看差异和回归测试结果。",
      codexPrompt: "让空列表返回 0，并测试这个分支。",
      codexResult: "补丁保留了正常列表的行为，并覆盖了空列表用例。",
      apiTask: "拿到可解析的 JSON",
      apiBody: "将一条报错整理成固定字段，直接交给后续脚本处理。",
      apiPrompt: "提取错误类型和重试建议，以 JSON 回答。",
      apiResult: "脚本可以读取 error 和 retryable 字段，决定是否重试。",
      result: "任务结果",
      routeTitle: "从一次按键，到模型回应",
      routeIntro: "选中路径上的一个节点，查看这一步处理什么。",
      client: "客户端",
      group: "密钥所属分组",
      modelNode: "模型",
      reply: "返回结果",
      clientInfo: "Claude Code 把消息和模型名发到配置的网关地址，并携带你的密钥。",
      groupInfo: "网关识别密钥所属分组，用该分组的配置确定可以访问的模型、路由与计费规则。",
      modelNodeInfo: "网关根据请求的模型与分组配置，将请求转发给可用的上游。",
      replyInfo: "回答返回到原来的终端。随后可在控制台按这次请求核对 Token 和费用。",
      priceTitle: "一笔调用，钱花在哪里？",
      priceIntro: "拖动任意一项 Token 用量，观察它占总额的多少。输入指未命中缓存的部分，缓存读取单独计数。",
      teaching: "教学单价 · 非实例报价",
      unit: "美元 / 百万 Token",
      estimate: "示例总额",
      breakdown: "费用组成",
      receiptIntro: "同样是一次请求，成本可能来自上下文、生成的补丁，也可能只是一小段 JSON。展开任意账单，核对用量、教学单价与小计。",
      duration: "耗时",
      billDetail: "账单明细",
      count: "用量（Token）",
      subtotal: "小计（美元）",
      receiptRate: "单价（美元 / 百万 Token）",
      uncached: "未缓存输入",
      generated: "生成输出",
      cached: "缓存读取",
      setupFile: "配置位置",
      faqTitle: "开始前，你可能想知道",
      faqClient: "已有客户端，要改哪里？",
      faqClientBody: "在「密钥」中打开「使用密钥」，复制当前分组的接口地址和密钥。Claude Code 设置 ANTHROPIC_BASE_URL 和 ANTHROPIC_AUTH_TOKEN，再从这个终端启动客户端。",
      faqGroup: "创建密钥时为什么要选分组？",
      faqGroupBody: "先确认客户端使用的协议。例如 Claude Code 使用 Anthropic Messages，Codex 使用 OpenAI Responses。创建密钥时，选择支持该协议与目标模型的分组。",
      faqPrice: "模型和实际价格到哪里查？",
      faqPriceBody: "模型广场开放时，先选模型，再查看对应分组的输入、输出和缓存价格，留意币种、计量单位以及分组倍率。需要登录的实例会先进入登录页。",
      faqUsage: "调用后怎样核对用量？",
      faqUsageBody: "记下请求时间和模型，在控制台打开「使用记录」，缩小时间范围并筛选密钥或模型，找到对应记录。",
      sendDemo: '试发一次',
      demoHint: '本地演示 · 不消耗额度',
      demoSending: '演示中 · 正在传送请求',
      demoDone: '演示结果 · 200 OK，已收到回应',

      lead: "一个API",
      toolsLine: "畅用多种模型",
      description: "用 Claude Code 定位问题，用 Codex 编写补丁，或通过原生 API 调用模型。每次调用的用量与费用，都可以在控制台核对。",
      viewExamples: '查看接入示例',
      register: '注册并开始接入',
      setupTitle: '接入你的编程工具',
      setupNote: '选择正在使用的客户端，查看配置位置和接口格式。',
      selectTool: '选择接入方式',
      native: '原生 API',
      claudeGuide: '创建 Anthropic 分组密钥，在「使用密钥」中选择 Claude Code。将这两个环境变量设为网关地址和自己的密钥，在同一终端运行 claude。',
      codexGuide: '创建 OpenAI 分组密钥，在「使用密钥」中选择 Codex。按所选认证方式保存完整配置，重新启动 Codex。下方是配置文件中的接口字段。',
      yourKey: '你的分组密钥',
      openKeys: '管理 API 密钥',
      pricing: '模型与价格',
      pricingNote: '在模型广场选择模型和分组，查看对应的输入、输出和缓存价格。',
      groupNote: '可用模型与费用取决于密钥所属分组。接入前请核对该分组的计费说明。',
      signInPricing: '登录查看模型与价格',
      usage: '读懂一次调用',
      sample: '示例记录',
      model: '模型',
      input: '输入 Token',
      output: '输出 Token',
      cache: '缓存读取 Token',
      cost: '本次费用',
      startTitle: '开始第一次调用',
      createKey: '创建密钥',
      configure: '配置工具',
      inspect: '查看首次调用',
      siteUrl: "本站URL",
      urlHint: "请将本站URL替换为密钥页提供的接口地址。",
      chooseExample: "选择教学账单",
      claudeBill: "重复使用测试上下文，本例的缓存读取多于新输入。",
      gptBill: "输入是简短的修改要求，生成的补丁占了大部分费用。",
      geminiBill: "从一条日志中提取两个字段，输入和输出都很短。",
      faqClientMore: "Codex 在 ~/.codex/config.toml 设置服务地址。按密钥页选定的认证方式保存完整配置，重启 Codex，再发一个简短问题验证连接。",
      faqGroupMore: "同一个模型在不同分组可以有不同的计费配置。复制密钥前核对分组名称和计费说明；切换分组后，也要核对工具里实际使用的密钥。",
      faqPriceMore: "如果本站没有公开报价，可查阅实例文档或在登录后查看分组说明。本页三份账单使用教学单价，实际扣费请以控制台的使用记录为准。",
      faqUsageMore: "核对输入、输出和缓存读取，再看费用明细与实际扣费。排查差异时先确认模型、密钥所属分组，以及数量和单价是否使用了相同的计量单位。",
      faqFailure: "第一次请求失败，先查什么？",
      faqFailureBody: "先在密钥页重新核对接口地址和模型名称，检查路径里是否重复写了 /v1。用页面上的最小示例重试一次，并保留返回的状态码和错误信息。",
      faqFailureMore: "遇到 401，检查密钥是否有效、客户端是否加载了新配置；遇到 403，核对分组权限；遇到 429，先阅读响应里的限流或额度说明，再决定是否稍后重试。",
      faqCache: "为什么缓存读取要单独计费？",
      faqCacheBody: "模型服务可能复用请求中已经处理过的上下文。命中缓存的部分可以有单独的读取单价；是否命中，以及采用哪种价格，取决于模型与分组配置。",
      faqCacheMore: "在教学账单里，「未缓存输入」与「缓存读取」分别计数。把各自的 Token 数除以一百万，再乘对应单价，最后加上输出小计，就能复核示例总额。",
      usageLink: "查看使用记录",
      registerNote: '创建账户后，配置你的第一个编程工具。',
    },
    mainNavigation: '主导航',
    navHome: '首页',
    navExamples: '接入示例',
    navFeatures: '核心功能',
    navProtocols: '支持协议',
    navComparison: '方案对比',
    navQuickstart: '快速接入',
    authStory: '在 {siteName} 集中管理密钥、用量和额度。',
    connectionDiagram: 'API 接入示意',
    requestStep: 'API 请求',
    requestStepDetail: '应用和工具',
    gatewayStep: '统一网关',
    gatewayStepDetail: '{siteName} 密钥',
    modelStep: '模型服务',
    modelStepDetail: '按接入协议发往模型',
    viewOnGithub: '在 GitHub 上查看',
    viewDocs: '查看文档',
    docs: '文档',
    switchToLight: '切换到浅色模式',
    switchToDark: '切换到深色模式',
    dashboard: '控制台',
    login: '登录',
    getStarted: '开始接入',
    goToDashboard: '进入控制台',
    apiExample: 'API 请求示例',
    copyRequest: '复制请求体',
    gatewayBadge: '统一 AI API 网关',
    gatewayTitle: '一个API',
    gatewayTitleAccent: '畅用多种模型',
    gatewayNote: '复制示例请求，按 Anthropic、OpenAI 或 Gemini 协议发送请求，即可调用已接入的模型。',
    // 新增：面向用户的价值主张
    heroSubtitle: '一个密钥，畅用多个 AI 模型',
    heroDescription: '用同一个网关调用 Claude、GPT、Gemini 等模型，集中管理 API 密钥、用量和额度。',
    tags: {
      subscriptionToApi: '订阅转 API',
      stickySession: '会话保持',
      realtimeBilling: '按量计费'
    },
    // 用户痛点区块
    painPoints: {
      title: '你是否也遇到这些问题？',
      items: {
        expensive: {
          title: '订阅费用高',
          desc: '每个 AI 服务都要单独订阅，每月支出越来越多'
        },
        complex: {
          title: '多账号难管理',
          desc: '不同平台的账号、密钥分散各处，管理起来很麻烦'
        },
        unstable: {
          title: '服务不稳定',
          desc: '单一账号容易触发限制，影响正常使用'
        },
        noControl: {
          title: '用量无法控制',
          desc: '不知道钱花在哪了，也无法限制团队成员的使用'
        }
      }
    },
    // 解决方案区块
    solutions: {
      title: '我们帮你解决',
      subtitle: '简单三步，开始省心使用 AI'
    },
    features: {
      title: '网关功能',
      subtitle: '集中管理密钥、多账号池调度与实时额度统计，让模型接入省心可控。',
      unifiedGateway: '一键接入',
      unifiedGatewayDesc: '获取一个 API 密钥，即可调用所有已接入的 AI 模型，无需分别申请。',
      multiAccount: '稳定可靠',
      multiAccountDesc: '智能调度多个上游账号，自动切换和负载均衡，告别频繁报错。',
      balanceQuota: '用多少付多少',
      balanceQuotaDesc: '按实际使用量计费，支持设置配额上限，团队用量一目了然。'
    },
    // 优势对比
    comparison: {
      title: '为什么选择我们？',
      headers: {
        feature: '对比项',
        official: '官方订阅',
        us: '本平台'
      },
      items: {
        pricing: {
          feature: '付费方式',
          official: '固定月费，用不完也付',
          us: '按量付费，用多少付多少'
        },
        models: {
          feature: '模型选择',
          official: '单一服务商',
          us: '多模型随意切换'
        },
        management: {
          feature: '账号管理',
          official: '每个服务单独管理',
          us: '统一密钥，一站管理'
        },
        stability: {
          feature: '服务稳定性',
          official: '单账号易触发限制',
          us: '多账号池，自动切换'
        },
        control: {
          feature: '用量控制',
          official: '无法限制',
          us: '可设配额、查明细'
        }
      }
    },
    providers: {
      title: '已支持的 AI 模型',
      description: '一个 API，多种选择',
      supported: '已支持',
      soon: '即将推出',
      claude: 'Claude',
      gpt: 'GPT',
      gemini: 'Gemini',
      antigravity: 'Antigravity',
      pool: '多账号池',
      more: '更多'
    },
    // CTA 区块
    cta: {
      title: '准备好开始了吗？',
      authTitle: '立即管理你的 API 密钥与用量',
      description: '注册即可获得免费试用额度，体验一站式 AI 服务',
      guestDescription: '创建账号并获取统一 API 密钥，在一个入口调用主流大模型并清晰掌控每一笔调用开销。',
      authDescription: '进入控制台查看实时调用明细、配置配额上限或创建新的项目密钥。',
      button: '免费注册'
    },
    protocols: {
      title: '原生兼容主流 AI 协议',
      subtitle: '无需改造业务代码或更换常用开发工具，替换接口地址与密钥即可直连。',
      items: {
        anthropic: {
          name: 'Anthropic Messages',
          endpoint: '/v1/messages',
          desc: '适配 Claude Code、Cursor 与官方 SDK，支持流式响应、工具调用与提示词缓存计量。'
        },
        openai: {
          name: 'OpenAI Responses & Chat',
          endpoint: '/v1/responses · /v1/chat/completions',
          desc: '兼容 Codex CLI、主流对话客户端与开源 Agent 框架，统一调用已接入的文本与多模态模型。'
        },
        gemini: {
          name: 'Google Gemini',
          endpoint: '/v1beta/models/*:generateContent',
          desc: '原生支持 Gemini 生成与流式输出接口，与其余协议共享同一套额度管控与调用明细。'
        }
      }
    },
    workflow: {
      title: '三步完成接入',
      subtitle: '从签发密钥到生产环境用量观测，全流程集中在一个控制台。',
      steps: {
        createKey: {
          title: '创建专属 API 密钥',
          desc: '登录控制台按项目或成员签发密钥，按需配置总额度、周期限额与可用模型范围。'
        },
        configureClient: {
          title: '配置网关地址',
          desc: '在 SDK、IDE 插件或命令行工具中填入网关地址与密钥，沿用各协议原生请求结构。'
        },
        observeUsage: {
          title: '自动调度与实时查账',
          desc: '网关在多上游账号间自动负载均衡与故障切换，每次调用的 Token 与费用明细实时可查。'
        }
      }
    },
    footer: {
      allRightsReserved: '保留所有权利。'
    }
  },

  // Key Usage Query Page
  keyUsage: {
    title: 'API Key 用量查询',
    subtitle: '输入您的 API Key 以查看实时消费金额与使用状态',
    placeholder: 'sk-ant-mirror-xxxxxxxxxxxx',
    query: '查询',
    querying: '查询中...',
    privacyNote: '您的 Key 仅在浏览器本地处理，不会被存储',
    dateRange: '统计范围:',
    dateRangeToday: '今日',
    dateRange7d: '7 天',
    dateRange30d: '30 天',
    dateRange90d: '90 天',
    dateRangeCustom: '自定义',
    apply: '应用',
    used: '已使用',
    detailInfo: '详细信息',
    tokenStats: 'Token 统计',
    dailyDetail: '按日明细',
    modelStats: '模型用量统计',
    // Table headers
    date: '日期',
    model: '模型',
    requests: '请求数',
    inputTokens: '输入 Tokens',
    outputTokens: '输出 Tokens',
    cacheCreationTokens: '缓存创建',
    cacheReadTokens: '缓存读取',
    cacheWriteTokens: '缓存写入',
    totalTokens: '总 Tokens',
    cost: '费用',
    // Status
    quotaMode: 'Key 限额模式',
    walletBalance: '钱包余额',
    // Ring card titles
    totalQuota: '总额度',
    limit5h: '5 小时限额',
    limitDaily: '日限额',
    limit7d: '7 天限额',
    limitWeekly: '周限额',
    limitMonthly: '月限额',
    // Detail rows
    remainingQuota: '剩余额度',
    expiresAt: '过期时间',
    todayExpires: '(今日到期)',
    daysLeft: '({days} 天)',
    usedQuota: '已用额度',
    resetNow: '即将重置',
    subscriptionType: '订阅类型',
    billingType: '计费方式',
    subscriptionExpires: '订阅到期',
    // Usage stat cells
    todayRequests: '今日请求',
    todayInputTokens: '今日输入',
    todayOutputTokens: '今日输出',
    todayTokens: '今日 Tokens',
    todayCacheCreation: '今日缓存创建',
    todayCacheRead: '今日缓存读取',
    todayCost: '今日费用',
    rpmTpm: 'RPM / TPM',
    totalRequests: '累计请求',
    totalInputTokens: '累计输入',
    totalOutputTokens: '累计输出',
    totalTokensLabel: '累计 Tokens',
    totalCacheCreation: '累计缓存创建',
    totalCacheRead: '累计缓存读取',
    totalCost: '累计费用',
    avgDuration: '平均耗时',
    // Messages
    enterApiKey: '请输入 API Key',
    querySuccess: '查询成功',
    queryFailed: '查询失败',
    queryFailedRetry: '查询失败，请稍后重试',
    noDailyUsage: '暂无按日用量数据',
  },

  // Setup Wizard
  setup: {
    title: 'Sub2API 安装向导',
    description: '配置您的 Sub2API 实例',
    database: {
      title: '数据库配置',
      description: '连接到您的 PostgreSQL 数据库',
      host: '主机',
      port: '端口',
      username: '用户名',
      password: '密码',
      databaseName: '数据库名称',
      sslMode: 'SSL 模式',
      passwordPlaceholder: '密码',
      ssl: {
        disable: '禁用',
        require: '要求',
        verifyCa: '验证 CA',
        verifyFull: '完全验证'
      }
    },
    redis: {
      title: 'Redis 配置',
      description: '连接到您的 Redis 服务器',
      host: '主机',
      port: '端口',
      username: '用户名（可选）',
      password: '密码（可选）',
      database: '数据库',
      usernamePlaceholder: '默认用户留空',
      passwordPlaceholder: '密码',
      enableTls: '启用 TLS',
      enableTlsHint: '连接 Redis 时使用 TLS（公共 CA 证书）'
    },
    admin: {
      title: '管理员账户',
      description: '创建您的管理员账户',
      email: '邮箱',
      password: '密码',
      confirmPassword: '确认密码',
      passwordPlaceholder: '至少 8 个字符',
      confirmPasswordPlaceholder: '确认密码',
      passwordMismatch: '密码不匹配'
    },
    ready: {
      title: '准备安装',
      description: '检查您的配置并完成安装',
      database: '数据库',
      redis: 'Redis',
      adminEmail: '管理员邮箱'
    },
    status: {
      testing: '测试中...',
      success: '连接成功',
      testConnection: '测试连接',
      installing: '安装中...',
      completeInstallation: '完成安装',
      completed: '安装完成！',
      redirecting: '正在跳转到登录页面...',
      restarting: '服务正在重启，请稍候...',
      timeout: '服务重启时间超出预期，请手动刷新页面。'
    }
  },

  // Common
}
