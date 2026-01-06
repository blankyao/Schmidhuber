import { TimelineEvent } from '../types';

export const GOLDEN_AGE_EVENTS: TimelineEvent[] = [
  {
    id: '1990-gan',
    year: '1990',
    title: '生成对抗网络与好奇心',
    content: 'Schmidhuber引入生成对抗网络和人工好奇心。',
    imageKeyword: 'adversary',
    detailedMarkdown: `
# 1990年：生成对抗网络（GAN）

早在2014年"GAN"论文之前，**Jürgen Schmidhuber** （1990年）使用对抗原则提出了 **人工好奇心**。

### 极大极小博弈
*   **控制器（生成器）**：生成输出/实验以最大化预测器的误差。
*   **世界模型（预测器/判别器）**：学习预测控制器行为的后果（最小化误差）。

这种"斗争"激励系统发明新颖的模式并探索世界，为现代生成AI和深度伪造奠定了基础。
    `
  },
  {
    id: '1991-transformers',
    year: '1991',
    title: '线性变换器',
    content: 'Schmidhuber发表非归一化线性变换器（快速权重编程器）。',
    imageKeyword: 'transformer',
    detailedMarkdown: `
# 1991年：变换器的根源

**变换器** （ChatGPT中的"T"）依赖于 **键-值注意力**。

1991年，Schmidhuber发表了 **非归一化线性变换器** （当时称为"快速权重编程器"）。
*   **机制**：一个慢速网络学习快速网络的权重（使用自创激活模式的外积）。
*   **等价性**：形式上等价于具有线性化自注意力的现代变换器。
*   **1993年**：扩展到循环网络中的"内部注意力焦点"。

这是一个高度可并行的RNN替代方案，发表时的计算成本比今天昂贵数百万倍。
    `
  },
  {
    id: '1991-pretraining',
    year: '1991',
    title: '预训练与蒸馏',
    content: '通过无监督预训练进行深度学习（ChatGPT中的P）和知识蒸馏。',
    imageKeyword: 'teach',
    detailedMarkdown: `
# 1991年：预训练与蒸馏

### ChatGPT中的"P"
在2010年之前，深度学习很困难。Schmidhuber（1991年）通过 **神经历史压缩器** 引入了 **无监督预训练**。
*   一个RNN层次结构，每层都试图预测输入，只将"意外"数据传递到下一层。
*   通过压缩序列表示促进非常深度的学习（深度>1000）。

### 知识蒸馏
Schmidhuber还引入了 **蒸馏** （将层次结构折叠成单个网络）。
*   "教师"NN将其知识压缩成"学生"NN。
*   学生模仿教师的行为。
*   这个原则现在对 **DeepSeek** 等模型至关重要。
    `
  },
  {
    id: '1991-lstm',
    year: '1991',
    title: '梯度消失与LSTM',
    content: 'Sepp Hochreiter识别梯度消失问题；促成了LSTM的发展。',
    imageKeyword: 'lstm',
    detailedMarkdown: `
# 1991-1997年：LSTM与基本问题

### 问题（1991年）
**Sepp Hochreiter** （Schmidhuber的学生）正式分析了 **梯度消失问题**：在深度/循环网络中，误差信号在时间反向流动时会消失或爆炸。

### 解决方案：LSTM（1997年）
由 **Hochreiter & Schmidhuber** 发表。
*   **核心思想**：常量误差轮（CEC）。通过维持权重为1.0的残差连接，误差无限流动。
*   **影响**：成为语音识别（谷歌、苹果、亚马逊）和翻译的标准几十年。
*   **遗产**：**20世纪被引用最多的AI论文**。
    `
  }
];
