/***
 * Clash Verge Rev 全局扩展脚本（懒人配置）/ Mihomo Party 覆写脚本
 * GitHub 资源一律走 gh-proxy：https://v4.gh-proxy.org/https://raw.githubusercontent.com/{owner}/{repo}/{branch}/{path}
 * GEO：MetaCubeX/meta-rules-dat 的 release 分支（持续构建，不用 GitHub latest 标签）
 * 国外 AI：blackmatrix7 OpenAI/Claude/Gemini/Copilot/Anthropic + MetaCubeX GEOSITE category-ai
 */

/**
 * 整个脚本的总开关，在Mihomo Party使用的话，请保持为true
 * true = 启用
 * false = 禁用
 */
const enable = true

const GH_PROXY = 'https://v4.gh-proxy.org/'
function ghRaw(path) {
    return `${GH_PROXY}https://raw.githubusercontent.com/${path}`
}

/**
 * 分流规则配置，会自动生成对应的策略组
 * 设置的时候可遵循“最小，可用”原则，把自己不需要的规则全禁用掉，提高效率
 * true = 启用
 * false = 禁用
 */
const ruleOptions = {
    apple: true, // 苹果服务
    microsoft: true, // 微软服务
    github: true, // Github
    google: true, // Google服务
    openai: true, // 国外AI和GPT
    spotify: false, // Spotify
    youtube: false, // YouTube
    bahamut: false, // 巴哈姆特/动画疯
    netflix: false, // Netflix网飞
    tiktok: false, // 国际版抖音
    disney: false, // 迪士尼
    pixiv: true, // Pixiv
    hbo: false, // HBO
    biliintl: false, // 哔哩哔哩东南亚
    tvb: false, // TVB
    hulu: false, // Hulu
    primevideo: false, // 亚马逊prime video
    telegram: true, // Telegram通讯软件
    line: true, // Line通讯软件
    whatsapp: true, // Whatsapp
    games: true, // 游戏策略组
    japan: false, // 日本网站策略组
    tracker: true, // 网络分析和跟踪服务
    ads: true, // 常见的网络广告
}

/**
 * 前置规则
 */
const rules = [
    'IP-CIDR,223.5.5.5/32,DIRECT,no-resolve',
    'IP-CIDR,223.6.6.6/32,DIRECT,no-resolve',
    'IP-CIDR,120.53.53.53/32,DIRECT,no-resolve',
    'IP-CIDR,1.12.12.12/32,DIRECT,no-resolve',
    'IP-CIDR,119.29.29.29/32,DIRECT,no-resolve',
    'DOMAIN-SUFFIX,eslint.org.cn,其他外网',
    'DOMAIN-SUFFIX,mry.best,国外AI',
    'DOMAIN-SUFFIX,qwen.ai,国内网站',
    'DOMAIN-SUFFIX,tongyi.aliyun.com,国内网站',
    'DOMAIN-SUFFIX,dashscope.aliyuncs.com,国内网站',
    'DOMAIN-SUFFIX,moonshot.cn,国内网站',
    'DOMAIN-SUFFIX,kimi.com,国内网站',
    'DOMAIN-SUFFIX,deepseek.com,国内网站',
    'DOMAIN-SUFFIX,volces.com,国内网站',
    'DOMAIN-SUFFIX,volcengine.com,国内网站',
    'DOMAIN-SUFFIX,bigmodel.cn,国内网站',
    'DOMAIN-SUFFIX,zhipuai.cn,国内网站',
    'DOMAIN-SUFFIX,siliconflow.cn,国内网站',
    'DOMAIN-SUFFIX,minimax.io,国内网站',
    'DOMAIN-SUFFIX,minimaxi.com,国内网站',
    'DOMAIN-SUFFIX,stepfun.com,国内网站',
    'DOMAIN-SUFFIX,baichuan-ai.com,国内网站',
    'DOMAIN-SUFFIX,01.ai,国内网站',
    'DOMAIN-SUFFIX,lingyiwanwu.com,国内网站',
    'DOMAIN-SUFFIX,hunyuan.tencent.com,国内网站',
    'DOMAIN-SUFFIX,xfyun.cn,国内网站',
    'DOMAIN-SUFFIX,modelscope.cn,国内网站',
    'DOMAIN-SUFFIX,intern-ai.org.cn,国内网站',
    'DOMAIN-SUFFIX,paratera.com,国内网站',
    'RULE-SET,cn_wechat,国内网站',
    'RULE-SET,cn_tencent,国内网站',
    'RULE-SET,cn_douyin,国内网站',
    'RULE-SET,cn_bytedance,国内网站',
    'RULE-SET,cn_chinamedia,国内网站',
    'RULE-SET,cn_bilibili,国内网站',
    'GEOSITE,tencent,国内网站',
    'GEOSITE,bytedance,国内网站',
    'GEOSITE,douyin,国内网站',
    'GEOSITE,bilibili,国内网站',
    'GEOSITE,category-media-cn,国内网站',
]

function preferJapan(regionNames) {
    const rest = regionNames.filter((name) => name !== 'JP日本')
    return regionNames.includes('JP日本') ? ['JP日本', ...rest] : rest
}

/**
 * 地区配置，通过regex匹配代理节点名称
 * regex会有一定概率误判，自己调整一下吧
 * excludeHighPercentage是排除高倍率节点的开关，只对地区分组有效
 * 倍率大于regions里的ratioLimit值的代理节点会被排除
 */
const regionOptions = {
    excludeHighPercentage: true,
    regions: [
        {
            name: 'JP日本',
            regex: /日本|🇯🇵|\bJP\b|japan|东京|東京|osaka|大阪|tokyo/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Japan.png',
        },
        {
            name: 'HK香港',
            regex: /港|🇭🇰|\bHK\b|hongkong|hong kong/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Hong_Kong.png',
        },
        {
            name: 'US美国',
            regex: /美国|🇺🇸|\bUS\b|\bUSA\b|united\s*states?|\bamerica\b/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/United_States.png',
        },
        {
            name: 'KR韩国',
            regex: /韩|🇰🇷|\bKR\b|korea/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Korea.png',
        },
        {
            name: 'SG新加坡',
            regex: /新加坡|🇸🇬|\bSG\b|singapore/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Singapore.png',
        },
        {
            name: 'CN中国大陆',
            regex: /中国|🇨🇳|\bCN\b|china/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/China_Map.png',
        },
        {
            name: 'TW台湾省',
            regex: /台湾|🇹🇼|\bTW\b|taiwan|tai wan/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/China.png',
        },
        {
            name: 'GB英国',
            regex: /英|🇬🇧|UK|united kingdom|great britain/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/United_Kingdom.png',
        },
        {
            name: 'DE德国',
            regex: /德国|🇩🇪|DE|germany/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Germany.png',
        },
        {
            name: 'MY马来西亚',
            regex: /马来|🇲🇾|MY|malaysia/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Malaysia.png',
        },
        {
            name: 'TK土耳其',
            regex: /土耳其|🇹🇷|TK|turkey/i,
            ratioLimit: 2,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Turkey.png',
        },
    ],
}

/**
 * 国内两组DNS作为主解析（防止代理失效的时候全局断网）
 * 国外DNS作为对外解析（防止国内DNS被污染）
 */
const chinaDNS = [
    '223.5.5.5',
    '119.29.29.29',
]

const foreignDNS = [
    'tls://8.8.8.8#默认节点',
    'tls://1.1.1.1#默认节点',
]

const qqDNS = ['119.29.29.29', '223.5.5.5']

/**
 * DNS 按 MetaCubeX 文档：respect-rules 时禁止 prefer-h3；
 * 节点域名必须走可达的 proxy-server-nameserver；国外 DoH 绑定已有策略组名，禁止不存在的 #PROXY。
 */
const dnsConfig = {
    enable: true,
    listen: '127.0.0.1:1053',
    ipv6: false,
    'prefer-h3': false,
    'use-hosts': true,
    'use-system-hosts': true,
    'respect-rules': true,
    'enhanced-mode': 'fake-ip',
    'fake-ip-range': '198.18.0.1/16',
    'fake-ip-filter': [
        '*.lan',
        '*.local',
        '+.market.xiaomi.com',
        '+.cyberspike.top',
        '+.hscsec.cn',
        '+.internalhsc.com',
        '+.internalhsc.cn',
        '+.netbird.selfhosted',
        'netbird.hscsec.cn',
    ],
    'default-nameserver': ['223.5.5.5', '119.29.29.29'],
    nameserver: [...chinaDNS],
    'proxy-server-nameserver': [...chinaDNS],
    'direct-nameserver': ['223.5.5.5', '119.29.29.29'],
    'nameserver-policy': {
        'geosite:private': 'system',
        'geosite:tencent,bytedance,douyin,bilibili': chinaDNS,
        '+.qq.com,+.weixin.qq.com,+.qpic.cn,+.qlogo.cn': qqDNS,
        'geosite:cn,steam@cn,category-games@cn,microsoft@cn,apple@cn': chinaDNS,
        'geosite:geolocation-!cn': foreignDNS,
    },
}

// 规则集通用配置
const ruleProviderCommon = {
    type: 'http',
    format: 'yaml',
    interval: 86400,
}

// 代理组通用配置
const groupBaseOption = {
    interval: 300,
    timeout: 5000,
    url: 'https://www.gstatic.com/generate_204',
    lazy: true,
    'max-failed-times': 3,
    hidden: false,
}

const ruleProviders = new Map()

// 程序入口
function main(config) {
    const proxyCount = config?.proxies?.length ?? 0
    const proxyProviderCount =
        typeof config?.['proxy-providers'] === 'object'
            ? Object.keys(config['proxy-providers']).length
            : 0
    if (proxyCount === 0 && proxyProviderCount === 0) {
        throw new Error('配置文件中未找到任何代理')
    }

    let regionProxyGroups = []
    let otherProxyGroups = (config.proxies ?? []).map((b) => {
        return b.name
    })
    let fallbackGroups = (config.proxies ?? []).filter((value) => {
        const name = String(value.name ?? '')
        return /港|🇭🇰|\bHK\b|hong\s*-?\s*kong/i.test(name)
    }).map((b) => {
        return b.name
    });


    config['allow-lan'] = true

    config['bind-address'] = '*'

    config['mode'] = 'rule'

    // 覆盖原配置中DNS配置
    config['dns'] = dnsConfig

    config['profile'] = {
        'store-selected': true,
        'store-fake-ip': true,
    }

    config['unified-delay'] = true

    config['tcp-concurrent'] = true

    /**
     * 这个值设置大点能省电，笔记本和手机需要关注一下
     */
    config['keep-alive-interval'] = 1800

    config['find-process-mode'] = 'strict'

    config['geodata-mode'] = true

    /**
     * 适合小内存环境，如果在旁路由里运行可以改成standard
     */
    config['geodata-loader'] = 'memconservative'

    config['geox-url'] = {
        geosite: ghRaw('MetaCubeX/meta-rules-dat/release/geosite.dat'),
        geoip: ghRaw('MetaCubeX/meta-rules-dat/release/geoip.dat'),
        mmdb: ghRaw('MetaCubeX/meta-rules-dat/release/country.mmdb'),
        asn: ghRaw('MetaCubeX/meta-rules-dat/release/GeoLite2-ASN.mmdb'),
    }

    config['geo-auto-update'] = true

    config['geo-update-interval'] = 24

    /**
     * 不开域名嗅探的话，日志里只会记录请求的ip，对查找问题不方便
     * override-destination默认值是true，但是个人建议全局设为false，否则某些应用会出现莫名其妙的问题
     * Mijia Cloud跳过是网上抄的
     */
    config['sniffer'] = {
      enable: true,
      'force-dns-mapping': true,
      'parse-pure-ip': false,
      'override-destination': true,
      sniff: {
        TLS: {
          ports: [443, 8443],
        },
        HTTP: {
          ports: [80, '8080-8880'],
        },
        QUIC: {
          ports: [443, 8443],
        },
      },
      'skip-src-address': [
        '127.0.0.0/8',
        '192.168.0.0/16',
        '10.0.0.0/8',
        '172.16.0.0/12',
      ],
      'force-domain': [
        '+.google.com',
        '+.googleapis.com',
        '+.googleusercontent.com',
        '+.antigravity.google',
        '+.youtube.com',
        '+.facebook.com',
        '+.messenger.com',
        '+.fbcdn.net',
        'fbcdn-a.akamaihd.net',
      ],
      'skip-domain': ['Mijia Cloud', '+.oray.com'],
    }

    /**
     * write-to-system如果设为true的话，有可能出现电脑时间不对的问题
     */
    config['ntp'] = {
        enable: true,
        'write-to-system': false,
        server: 'cn.ntp.org.cn',
    }

    /**
     * 总开关关闭时不处理策略组
     */
    if (!enable) {
        return config
    }

    ;[
        ['cn_wechat', 'WeChat/WeChat.yaml'],
        ['cn_tencent', 'Tencent/Tencent.yaml'],
        ['cn_douyin', 'DouYin/DouYin.yaml'],
        ['cn_bytedance', 'ByteDance/ByteDance.yaml'],
        ['cn_chinamedia', 'ChinaMedia/ChinaMedia.yaml'],
        ['cn_bilibili', 'BiliBili/BiliBili.yaml'],
    ].forEach(([name, file]) => {
        ruleProviders.set(name, {
            ...ruleProviderCommon,
            behavior: 'classical',
            format: 'yaml',
            url: ghRaw(`blackmatrix7/ios_rule_script/master/rule/Clash/${file}`),
            path: `./ruleset/blackmatrix7/${file.split('/').pop()}`,
        })
    })

    regionOptions.regions.forEach((region) => {
        /**
         * 提取倍率符合要求的代理节点
         * 判断倍率有问题的话，大概率是这个正则的问题，可以自行修改
         * 自己改正则的话记得必须把倍率的number值提取出来
         */
        let proxies = (config.proxies ?? [])
            .filter((a) => {
                const n = String(a.name ?? '')
                const multiplier =
                    /(?<=[xX✕✖⨉倍率])([1-9]+(\.\d+)*|0{1}\.\d+)(?=[xX✕✖⨉倍率])*/i.exec(
                        n
                    )?.[1]
                return (
                    n.match(region.regex) &&
                    parseFloat(multiplier || '0') <= region.ratioLimit
                )
            })
            .map((b) => {
                return b.name
            })

        /**
         * 必须再判断一下有没有符合要求的代理节点
         * 没有的话，这个策略组就不应该存在
         * 我喜欢自动选择延迟最低的节点，喜欢轮询的可以自己修改
         */
        if (proxies.length > 0) {
            regionProxyGroups.push({
                ...groupBaseOption,
                name: region.name,
                type: 'select',
                tolerance: 50,
                icon: region.icon,
                proxies: proxies,
            })
        }

        otherProxyGroups = otherProxyGroups.filter((x) => !proxies.includes(x))
    })

    const proxyGroupsRegionNames = preferJapan(
        regionProxyGroups.map((value) => {
            return value.name
        })
    )

    if (otherProxyGroups.length > 0) {
        proxyGroupsRegionNames.push('其他节点')
    }

    config['proxy-groups'] = [
        {
            ...groupBaseOption,
            name: '默认节点',
            type: 'select',
            proxies: [...proxyGroupsRegionNames, ...(fallbackGroups.length > 0 ? ['自动回退'] : []), '直连'],
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Proxy.png',
        },
        ...(fallbackGroups.length > 0 ? [{
            ...groupBaseOption,
            name: '自动回退',
            type: 'fallback',
            proxies: fallbackGroups,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Auto.png',
        }] : [])
    ]

    config.proxies = config?.proxies || []
    config.proxies.push({
        name: '直连',
        type: 'direct',
        udp: true,
    })

    if (ruleOptions.openai) {
        rules.push(
            'DOMAIN-SUFFIX,googleapis.com,国外AI',
            'DOMAIN-SUFFIX,antigravity.google,国外AI',
            'DOMAIN-SUFFIX,antigravity.google.com,国外AI',
            'DOMAIN-SUFFIX,cursor.sh,国外AI',
            'DOMAIN-SUFFIX,cursor.com,国外AI',
            'DOMAIN-SUFFIX,cursorapi.com,国外AI',
            'DOMAIN-SUFFIX,anysphere.co,国外AI',
            'DOMAIN-SUFFIX,anysphere.com,国外AI',
            'RULE-SET,ai_openai,国外AI',
            'RULE-SET,ai_claude,国外AI',
            'RULE-SET,ai_gemini,国外AI',
            'RULE-SET,ai_copilot,国外AI',
            'RULE-SET,ai_anthropic,国外AI',
            'GEOSITE,category-ai-!cn,国外AI',
            'GEOSITE,category-ai-chat-!cn,国外AI',
        )
        const bm7 = 'blackmatrix7/ios_rule_script/master/rule/Clash'
        ;[
            ['ai_openai', 'OpenAI/OpenAI.yaml'],
            ['ai_claude', 'Claude/Claude.yaml'],
            ['ai_gemini', 'Gemini/Gemini.yaml'],
            ['ai_copilot', 'Copilot/Copilot.yaml'],
            ['ai_anthropic', 'Anthropic/Anthropic.yaml'],
        ].forEach(([name, file]) => {
            ruleProviders.set(name, {
                ...ruleProviderCommon,
                behavior: 'classical',
                format: 'yaml',
                url: ghRaw(`${bm7}/${file}`),
                path: `./ruleset/blackmatrix7/${file.split('/').pop()}`,
            })
        })
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '国外AI',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://chat.openai.com/cdn-cgi/trace',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/ChatGPT.png',
        })
    }

    if (ruleOptions.youtube) {
        rules.push('GEOSITE,youtube,YouTube')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'YouTube',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.youtube.com/s/desktop/494dd881/img/favicon.ico',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/YouTube.png',
        })
    }

    if (ruleOptions.biliintl) {
        rules.push('GEOSITE,biliintl,哔哩哔哩东南亚')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '哔哩哔哩东南亚',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.bilibili.tv/',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/bilibili_3.png',
        })
    }

    if (ruleOptions.bahamut) {
        rules.push('GEOSITE,bahamut,巴哈姆特')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '巴哈姆特',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://ani.gamer.com.tw/ajax/getdeviceid.php',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Bahamut.png',
        })
    }

    if (ruleOptions.disney) {
        rules.push('GEOSITE,disney,Disney+')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'Disney+',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://disney.api.edge.bamgrid.com/devices',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Disney+.png',
        })
    }

    if (ruleOptions.netflix) {
        rules.push('GEOSITE,netflix,NETFLIX')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'NETFLIX',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://api.fast.com/netflix/speedtest/v2?https=true',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Netflix.png',
        })
    }

    if (ruleOptions.tiktok) {
        rules.push('GEOSITE,tiktok,Tiktok')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'Tiktok',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.tiktok.com/',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/TikTok.png',
        })
    }

    if (ruleOptions.spotify) {
        rules.push('GEOSITE,spotify,Spotify')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'Spotify',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://spclient.wg.spotify.com/signup/public/v1/account',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Spotify.png',
        })
    }

    if (ruleOptions.pixiv) {
        rules.push('GEOSITE,pixiv,Pixiv')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'Pixiv',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://spclient.wg.spotify.com/signup/public/v1/account',
            icon: 'https://play-lh.googleusercontent.com/8pFuLOHF62ADcN0ISUAyEueA5G8IF49mX_6Az6pQNtokNVHxIVbS1L2NM62H-k02rLM=w240-h480-rw',
        })
    }

    if (ruleOptions.hbo) {
        rules.push('GEOSITE,hbo,HBO')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'HBO',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.hbo.com/favicon.ico',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/HBO.png',
        })
    }

    if (ruleOptions.tvb) {
        rules.push('GEOSITE,tvb,TVB')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'TVB',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.tvb.com/logo_b.svg',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/TVB.png',
        })
    }

    if (ruleOptions.primevideo) {
        rules.push('GEOSITE,primevideo,Prime Video')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'Prime Video',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://m.media-amazon.com/images/G/01/digital/video/web/logo-min-remaster.png',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Prime_Video.png',
        })
    }

    if (ruleOptions.hulu) {
        rules.push('GEOSITE,hulu,Hulu')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'Hulu',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://auth.hulu.com/v4/web/password/authenticate',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Hulu.png',
        })
    }

    if (ruleOptions.telegram) {
        rules.push('GEOIP,telegram,Telegram')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'Telegram',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.telegram.org/img/website_icon.svg',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Telegram.png',
        })
    }

    if (ruleOptions.whatsapp) {
        rules.push('GEOSITE,whatsapp,WhatsApp')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'WhatsApp',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://web.whatsapp.com/data/manifest.json',
            icon: 'https://static.whatsapp.net/rsrc.php/v3/yP/r/rYZqPCBaG70.png',
        })
    }

    if (ruleOptions.line) {
        rules.push('GEOSITE,line,Line')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: 'Line',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://line.me/page-data/app-data.json',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Line.png',
        })
    }

    if (ruleOptions.games) {
        rules.push(
            'GEOSITE,category-games@cn,国内网站',
            'GEOSITE,category-games,游戏专用'
        )
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '游戏专用',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Game.png',
        })
    }

    if (ruleOptions.tracker) {
        rules.push('GEOSITE,tracker,跟踪分析')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '跟踪分析',
            type: 'select',
            proxies: ['REJECT', '直连', '默认节点'],
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Reject.png',
        })
    }

    if (ruleOptions.ads) {
        rules.push('GEOSITE,category-ads-all,广告过滤')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '广告过滤',
            type: 'select',
            proxies: ['REJECT', '直连', '默认节点'],
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Advertising.png',
        })
    }

    if (ruleOptions.apple) {
        rules.push('GEOSITE,apple-cn,苹果服务')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '苹果服务',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.apple.com/library/test/success.html',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Apple_2.png',
        })
    }

    if (ruleOptions.google) {
        rules.push('GEOSITE,google,谷歌服务')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '谷歌服务',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.google.com/generate_204',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Google_Search.png',
        })
    }

    if (ruleOptions.github) {
      rules.push('GEOSITE,github,Github')
      config['proxy-groups'].push({
        ...groupBaseOption,
        name: 'Github',
        type: 'select',
        proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
        url: 'https://github.com/robots.txt',
        icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/GitHub.png',
      })
    }
  
    if (ruleOptions.microsoft) {
        rules.push('GEOSITE,microsoft@cn,国内网站', 'GEOSITE,microsoft,微软服务')
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '微软服务',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://www.msftconnecttest.com/connecttest.txt',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Microsoft.png',
        })
    }

    if (ruleOptions.japan) {
        rules.push(
            'RULE-SET,category-bank-jp,日本网站',
            'GEOIP,jp,日本网站,no-resolve'
        )
        ruleProviders.set('category-bank-jp', {
            ...ruleProviderCommon,
            behavior: 'domain',
            format: 'mrs',
            url: ghRaw('MetaCubeX/meta-rules-dat/meta/geo/geosite/category-bank-jp.mrs'),
            path: './ruleset/MetaCubeX/category-bank-jp.mrs',
        })
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '日本网站',
            type: 'select',
            proxies: ['默认节点', ...proxyGroupsRegionNames, '直连'],
            url: 'https://r.r10s.jp/com/img/home/logo/touch.png',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/JP.png',
        })
    }

    rules.push(
        'GEOSITE,private,DIRECT',
        'GEOIP,private,DIRECT,no-resolve',
        'IP-CIDR,10.0.0.0/8,DIRECT,no-resolve',
        'IP-CIDR,100.64.0.0/10,DIRECT,no-resolve',
        'IP-CIDR,100.98.0.0/16,DIRECT,no-resolve',
        'IP-CIDR6,fd00::/8,DIRECT,no-resolve',
        'GEOSITE,cn,国内网站',
        'GEOIP,cn,国内网站,no-resolve',
        'IP-CIDR,1.1.1.1/32,默认节点,no-resolve',
        'IP-CIDR,1.0.0.1/32,默认节点,no-resolve',
        'IP-CIDR,8.8.8.8/32,默认节点,no-resolve',
        'IP-CIDR,8.8.4.4/32,默认节点,no-resolve',
        'MATCH,其他外网'
    )
    config['proxy-groups'].push(
        {
            ...groupBaseOption,
            name: '其他外网',
            type: 'select',
            proxies: ['默认节点', '国内网站', ...proxyGroupsRegionNames],
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Streaming!CN.png',
        },
        {
            ...groupBaseOption,
            name: '国内网站',
            type: 'select',
            proxies: ['直连', '默认节点', ...proxyGroupsRegionNames],
            url: 'https://www.gstatic.cn/generate_204',
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/StreamingCN.png',
        }
    )

    config['proxy-groups'] = config['proxy-groups'].concat(regionProxyGroups)

    // 覆盖原配置中的规则
    config['rules'] = rules
    config['rule-providers'] = Object.fromEntries(ruleProviders)

    if (otherProxyGroups.length > 0) {
        config['proxy-groups'].push({
            ...groupBaseOption,
            name: '其他节点',
            type: 'select',
            proxies: otherProxyGroups,
            icon: 'https://v4.gh-proxy.org/https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/World_Map.png',
        })
    }

    // 返回修改后的配置
    return config
}
