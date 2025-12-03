import { CompanyData } from './types';

export const AI_DATA_2025: CompanyData[] = [
  {
    id: 'deepseek',
    name: 'DeepSeek',
    description: '以低成本高性能模型打破业界认知，引发全球AI界震动。',
    colorClass: 'text-blue-400 border-blue-500/30 bg-blue-950/20',
    releases: [
      { monthOrder: 1, date: '1月20日', title: 'DeepSeek-R1 推理模型', description: '性能对标OpenAI o1，训练成本仅560万美元', tags: ['推理', '低成本'] },
      { monthOrder: 9, date: '9月29日', title: 'DeepSeek-V3.2-Exp 实验版', description: '引入稀疏注意力(DSA)机制，API降价超50%', tags: ['架构创新', 'API'] },
      { monthOrder: 11, date: '11月27日', title: 'DeepSeekMath-V2', description: '专注于定理证明和自我验证能力', tags: ['数学', '推理'] },
      { monthOrder: 12, date: '12月1日', title: 'DeepSeek-V3.2 正式版', description: '高计算版Speciale在推理能力上超越GPT-5', tags: ['SOTA', '旗舰'] },
    ]
  },
  {
    id: 'openai',
    name: 'OpenAI',
    description: '发布GPT-5，在数学、编码、视觉感知等领域取得新突破。',
    colorClass: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20',
    releases: [
      { monthOrder: 2, date: '2月27日', title: 'GPT-4.5', tags: ['升级'] },
      { monthOrder: 3, date: '3月26日', title: 'GPT-4o (2025-03-26)', description: '复杂指令遵循能力大幅提升', tags: ['指令遵循'] },
      { monthOrder: 4, date: '4月', title: 'o3 推理模型', tags: ['推理'] },
      { monthOrder: 8, date: '8月7日', title: 'GPT-5', description: '统一系统架构，包含Thinking推理模型', tags: ['旗舰', '里程碑'] },
      { monthOrder: 8, date: '8月', title: 'gpt-oss-120b & 20b', description: '两款开源推理模型', tags: ['开源'] },
    ]
  },
  {
    id: 'google',
    name: 'Google',
    description: 'Gemini 3登场，整合搜索，多模态能力全面爆发。',
    colorClass: 'text-red-400 border-red-500/30 bg-red-950/20',
    releases: [
      { monthOrder: 2, date: '2月', title: 'Gemini 2.0 系列', description: 'Flash, Pro, Flash-Lite, Flash Thinking', tags: ['多模态'] },
      { monthOrder: 3, date: '3月', title: 'Gemma-3', description: '开源小模型', tags: ['开源'] },
      { monthOrder: 5, date: '5月', title: 'Google I/O 新品', description: 'Veo 3视频模型, Imagen 4图像模型, Jules代码助手', tags: ['视频', '图像', '工具'] },
      { monthOrder: 11, date: '11月18日', title: 'Gemini 3 Pro & Deep Think', description: '登顶LMArena排行榜', tags: ['旗舰', 'SOTA'] },
    ]
  },
  {
    id: 'alibaba',
    name: 'Alibaba',
    description: 'Qwen3系列表现抢眼，开源生态贡献巨大，跻身全球前三。',
    colorClass: 'text-orange-400 border-orange-500/30 bg-orange-950/20',
    releases: [
      { monthOrder: 4, date: '4月29日', title: 'Qwen3 系列开源', description: '旗舰Qwen3-235B-A22B创开源新高', tags: ['开源', '旗舰'] },
      { monthOrder: 7, date: '7月25日', title: 'Qwen3 推理模型', description: '性能比肩Gemini-2.5 pro和o4-mini', tags: ['推理'] },
      { monthOrder: 7, date: '7月', title: 'Qwen3-Coder', description: '专业编程模型', tags: ['代码'] },
      { monthOrder: 9, date: '9月', title: 'Qwen3-Next & Qwen3-Max', description: 'Max参数超万亿，性能全球前三', tags: ['万亿参数'] },
      { monthOrder: 10, date: 'Q4', title: 'Wan2.5 & 通义百聆', description: '视觉与语音模型', tags: ['多模态'] },
    ]
  },
  {
    id: 'tencent',
    name: 'Tencent',
    description: '开源MoE架构模型，3D生成与长文本能力表现突出。',
    colorClass: 'text-sky-400 border-sky-500/30 bg-sky-950/20',
    releases: [
      { monthOrder: 3, date: '3月21日', title: '混元T1', description: '深度思考模型正式版', tags: ['推理'] },
      { monthOrder: 6, date: '6月27日', title: 'Hunyuan-A13B 开源', description: '业界首个13B级MoE开源混合推理模型', tags: ['开源', 'MoE'] },
      { monthOrder: 7, date: '7月', title: '混元3D世界模型', description: '评测排名全球第一', tags: ['3D', 'SOTA'] },
      { monthOrder: 8, date: '8月', title: '小尺寸模型系列', description: '适配消费级显卡 (0.5B-7B)', tags: ['端侧'] },
      { monthOrder: 11, date: '11月', title: 'HunyuanOCR', tags: ['工具'] },
    ]
  },
  {
    id: 'bytedance',
    name: 'ByteDance',
    description: '豆包模型使用量爆发，视频生成与Agentic Coding持续发力。',
    colorClass: 'text-violet-400 border-violet-500/30 bg-violet-950/20',
    releases: [
      { monthOrder: 2, date: '2月', title: 'VideoWorld', description: '开源视频生成模型', tags: ['视频', '开源'] },
      { monthOrder: 6, date: '6月11日', title: '豆包大模型 1.6', description: '价格下降63%，同时发布Seedance视频模型', tags: ['成本', '视频'] },
      { monthOrder: 10, date: '10月', title: '豆包 1.6 升级版', description: '日均token超30万亿', tags: ['应用'] },
      { monthOrder: 11, date: '11月', title: 'Doubao-Seed-Code', description: '专为Agentic Coding优化', tags: ['代码', 'Agent'] },
    ]
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    description: 'Claude 4系列定义"世界上最好的编程模型"，长窗口注意力惊人。',
    colorClass: 'text-amber-200 border-amber-500/30 bg-amber-950/20',
    releases: [
      { monthOrder: 2, date: '2月25日', title: 'Claude 3.7 Sonnet', description: '全球首款混合推理模型', tags: ['推理'] },
      { monthOrder: 5, date: '5月22日', title: 'Claude 4 系列', description: '连续工作7小时，最好的编程模型', tags: ['编程', '长窗口'] },
      { monthOrder: 8, date: '8月6日', title: 'Claude Opus 4.1', tags: ['升级'] },
      { monthOrder: 9, date: '9月30日', title: 'Claude Sonnet 4.5', description: '30小时持续注意力', tags: ['Agent'] },
      { monthOrder: 11, date: '11月25日', title: 'Claude Opus 4.5', description: '价格大幅降低2/3', tags: ['降价'] },
    ]
  },
];

export const TRENDS = [
  { icon: 'Brain', title: '推理能力', desc: '成为竞争核心，DeepSeek-R1与OpenAI o3引领风潮。' },
  { icon: 'TrendingDown', title: '成本骤降', desc: 'API价格大幅跳水，打破"高投入"认知。' },
  { icon: 'Unlock', title: '开源追赶', desc: 'Qwen3与Llama等开源模型性能比肩顶尖闭源模型。' },
  { icon: 'Video', title: '多模态爆发', desc: '视频生成(Veo, Sora级)与3D模型进入实用阶段。' },
  { icon: 'Bot', title: 'Agent 崛起', desc: '从单纯对话转向能够长时间独立完成任务的智能体。' },
];