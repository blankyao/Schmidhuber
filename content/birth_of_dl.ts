import { TimelineEvent } from '../types';

export const BIRTH_OF_DL_EVENTS: TimelineEvent[] = [
  {
    id: '1965-deep-learning',
    year: '1965',
    title: '第一个深度学习',
    content: 'Ivakhnenko和Lapa引入第一个可用的深度学习算法，用于具有多层的多层感知器。',
    imageKeyword: 'deep',
    detailedMarkdown: `
# 1965年：深度学习的诞生

**Alexey Ivakhnenko** 和 **V.G. Lapa** （乌克兰/苏联）引入了第一个通用的、可用的深度多层感知器（MLP）学习算法。

*   **方法**：数据处理群方法（GMDH）。
*   **成就**：到1971年，他们描述了一个具有 **8层** 的深度学习网络。
*   **技术**：层通过回归分析逐步增长和训练，使用验证集修剪多余的单元。

这项工作表明，深度网络可以学习数据的分层内部表示，这比"深度学习"一词在西方成为流行词早了几十年。
    `
  },
  {
    id: '1967-sgd',
    year: '1967',
    title: '通过SGD进行深度学习',
    content: 'Shun-Ichi Amari使用随机梯度下降训练深度多层感知器。',
    imageKeyword: 'gradient',
    detailedMarkdown: `
# 1967年：通过随机梯度下降进行深度学习

当Ivakhnenko逐层构建网络时，**Shun-Ichi Amari** （1967年）建议以非增量、端到端的方式训练具有许多层的MLP。

*   **算法**：**随机梯度下降（SGD）**，最初由Robbins & Monro（1951年）提出。
*   **结果**：Amari和他的学生Saito在一个五层MLP中学习了内部表示，以分类非线性可分模式。

这种方法——通过SGD学习有用的内部表示——仍然是训练现代AI模型的主导范式。
    `
  },
  {
    id: '1970-backprop',
    year: '1970',
    title: '反向传播',
    content: 'Seppo Linnainmaa发表自动微分的反向模式（反向传播）。',
    imageKeyword: 'code',
    detailedMarkdown: `
# 1970年：反向传播

著名的 **反向传播** 算法（或"自动微分的反向模式"）是PyTorch、TensorFlow和现代AI训练的基础。

*   **发明者**：**Seppo Linnainmaa** （1970年）。
*   **神经网络应用**：首次专门应用于神经网络的是 **Paul Werbos** （1982年）。
*   **实验分析**：Rumelhart、Hinton & Williams（1985年）证明它可以产生有用的内部表示（尽管Amari在几十年前就用SGD证明了这一点）。

**核心概念**：这是对可微节点网络实施Leibniz链式法则（1676年）的一种有效方式。
    `
  },
  {
    id: '1979-cnn',
    year: '1979',
    title: '卷积神经网络',
    content: 'Kunihiko Fukushima引入Neocognitron，卷积神经网络的架构。',
    imageKeyword: 'vision',
    detailedMarkdown: `
# 1979年：第一个深度卷积神经网络

**Kunihiko Fukushima** 引入了 **Neocognitron**，这是 **卷积神经网络（CNN）** 的基本架构。

### 主要特点
1.  **卷积层**：用于局部特征提取。
2.  **下采样/池化**：用于空间不变性。

受Hubel和Wiesel的神经生理学发现启发，这个架构是Yann LeCun的LeNet和现代视觉变换器的祖先。
*   **1987年**：Alex Waibel将卷积与反向传播结合起来（TDNN）。
*   **2011年**：**Dan Ciresan** （Schmidhuber实验室）创建了 **DanNet**，第一个赢得国际计算机视觉比赛的GPU加速深度CNN，引发了现代计算机视觉革命。
    `
  }
];
