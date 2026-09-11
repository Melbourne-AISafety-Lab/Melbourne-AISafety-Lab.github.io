export type ConferencePublication = {
  title: string
  authors: string
  venue: string
  url: string
}

export type ConferenceGroup = {
  shortName: string
  name: string
  date?: string
  location?: string
  publications: ConferencePublication[]
}

export type PublicationYear = {
  year: number
  groups: ConferenceGroup[]
}

export const publicationYears: PublicationYear[] = [
  {
    "year": 2026,
    "groups": [
      {
        "shortName": "EMNLP",
        "name": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
        "date": "24–29 October 2026",
        "location": "Budapest, Hungary",
        "publications": [
          {
            "title": "VisER: Visual Evidence and Reliance for Object Hallucination Detection in LVLMs",
            "authors": "Afsaneh Hasanebrahimi, Hanxun Huang, Christopher Leckie, Sarah Erfani",
            "venue": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
            "url": "https://arxiv.org/html/2608.30480"
          },
          {
            "title": "AutoLexSteer: Automatic Contrast Construction for Lexical Activation Steering",
            "authors": "Shuhe Wang, Lachlan Cowley, Eduard Hovy, Jey Han Lau",
            "venue": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
            "url": "https://2026.emnlp.org/program/main_papers/"
          },
          {
            "title": "MUDIDI: A Two-Stage Framework for Multilingual Dictionary Digitization with Language Models",
            "authors": "David Setiawan, Temuulen Khishigsuren, Milind Agarwal, Pagnarith Pit, Aso Mahmudi, Ekaterina Vylomova",
            "venue": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
            "url": "https://arxiv.org/abs/2606.09435"
          },
          {
            "title": "Implicit Personality Representations in Humans and LLMs",
            "authors": "Yilin Geng, Omri Abend, Eduard Hovy, Lea Frermann",
            "venue": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
            "url": "https://2026.emnlp.org/program/main_papers/"
          },
          {
            "title": "Conformal Privacy Auditing: Calibrated Re-identification Attacks with Statistical Guarantees",
            "authors": "Shuo Huang, Gholamreza Haffari, Xingliang Yuan, Lizhen Qu",
            "venue": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
            "url": "https://xyuancs.github.io/"
          },
          {
            "title": "HarmProfile: Characterizing Harmful Distributions in Frontier LLMs",
            "authors": "Zhouyuan Ma, Yutao Wu, Hanxun Huang, Xiang Zheng, Xiao Liu, Yixin Cao, Zuxuan Wu, Xingjun Ma, Yu-Gang Jiang",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2026",
            "url": "https://arxiv.org/abs/2608.14577"
          },
          {
            "title": "AutoBackdoor: Automating Backdoor Attacks via LLM Agents",
            "authors": "Yige Li, Zhe Li, Wei Zhao, Nay Myat Min, Hanxun Huang, Xingjun Ma, Jun Sun",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2026",
            "url": "https://arxiv.org/abs/2511.16709"
          }
        ]
      },
      {
        "shortName": "ECCV",
        "name": "European Conference on Computer Vision (ECCV)",
        "date": "8–12 September 2026",
        "location": "Malmö, Sweden",
        "publications": [
          {
            "title": "Invoice Haystack: Benchmarking Document Retrieval and Visual Question Answering Under Strong Visual Homogeneity",
            "authors": "Heethanjan Kanagalingam, Thenukan Pathmanathan, Mokeeshan Vathanakumar, Basim Azam, Sarah Erfani, Naveed Akhtar",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://arxiv.org/abs/2606.25343"
          },
          {
            "title": "Leveraging Dark Knowledge for Intrinsic Multimodal Out-of-Distribution Detection",
            "authors": "Nimeshika Udayangani, Christopher Leckie, Sarah M. Erfani",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://openreview.net/forum?id=2412wDS7ZC"
          },
          {
            "title": "GeoDetect: Geometric Adversarial Detection for VLPs",
            "authors": "Afsaneh Hasanebrahimi, Hanxun Huang, Christopher Leckie, James Bailey, Sarah Erfani",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://arxiv.org/abs/2607.14737"
          },
          {
            "title": "Intermediate Text Representation Guided Text-to-Image Generation for Enhancing One-and-Only Alignment",
            "authors": "Soyoun Won, Aryan Yazdan Parast, Basim Azam, Jean Honorio, Naveed Akhtar",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://arxiv.org/abs/2606.30262"
          },
          {
            "title": "HSFM: Hard-Set-Guided Feature-Space Meta-Learning for Robust Classification under Spurious Correlations",
            "authors": "Aryan Yazdan Parast, Khawar Islam, Soyoun Won, Basim Azam, Naveed Akhtar",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://arxiv.org/html/2603.29313"
          },
          {
            "title": "S²-FracMix: Label-Preserving Self-Saliency Mixup Augmentation",
            "authors": "Khawar Islam, Arif Mahmood, Xin Jin, Naveed Akhtar",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://arxiv.org/abs/2606.25784"
          },
          {
            "title": "ReasonCLIP-58M: Visually Grounded Commonsense Reasoning Supervision for CLIP",
            "authors": "Sicheng Zhang, Muzammal Naseer, Binzhu Xie, Naufal Suryanto, Shi Qiu, Jamal Bentahar, Naveed Akhtar, M Kabiruzzaman Shah",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://arxiv.org/abs/2606.26794"
          }
        ]
      },
      {
        "shortName": "KDD",
        "name": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
        "date": "9–13 August 2026",
        "location": "Jeju, South Korea",
        "publications": [
          {
            "title": "AUDETER: A Large-scale Dataset for Deepfake Audio Detection in Open Worlds",
            "authors": "Qizhou Wang, Hanxun Huang, Guansong Pang, Sarah Erfani, Christopher Leckie",
            "venue": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
            "url": "https://arxiv.org/abs/2509.04345"
          }
        ]
      },
      {
        "shortName": "ICML",
        "name": "International Conference on Machine Learning (ICML)",
        "date": "6–11 July 2026",
        "location": "Seoul, South Korea",
        "publications": [
          {
            "title": "Fox in the Henhouse: Supply-Chain Backdoor Attacks Against Reinforcement Learning",
            "authors": "Shijie Liu, Andrew C. Cullen, Paul Montague, Sarah Erfani, Benjamin I. P. Rubinstein",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2026/poster/66677"
          },
          {
            "title": "Mechanistic Anomaly Detection via Functional Attribution",
            "authors": "Hugo Lyons Keenan, Sarah Erfani, Christopher Leckie",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2026/poster/63869"
          },
          {
            "title": "Density-Aware Translation of Spurious Correlations in Zero-Shot VLMs",
            "authors": "Afsaneh Hasanebrahimi, Hanxun Huang, Christopher Leckie, Sarah Erfani",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/abs/2606.01710"
          },
          {
            "title": "Semantic Robustness Certification for Vision-Language Models",
            "authors": "Peiyu Yang, Paul Montague, Feng Liu, Andrew C. Cullen, Amardeep Kaur, Christopher Leckie, Sarah M. Erfani",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/abs/2606.18839"
          },
          {
            "title": "TRACER: Persistent Regularization for Robust Multimodal Finetuning",
            "authors": "Hesam Asadollahzadeh, Feng Liu, Christopher Leckie, Sarah M. Erfani",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/abs/2605.29380"
          },
          {
            "title": "AudioMosaic: Contrastive Masked Audio Representation Learning",
            "authors": "Hanxun Huang, Qizhou Wang, Xingjun Ma, Cihang Xie, Christopher Leckie, Sarah Erfani",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/abs/2605.14231"
          },
          {
            "title": "Zero-source LLM Hallucination Detection with Human-like Criteria Probing",
            "authors": "Jiahao Yang, Shuhai Zhang, Hailong Kang, Feng Liu, Qi Chen, Mingkui Tan",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2026/poster/61260"
          },
          {
            "title": "Once-for-All: Scalable Simultaneous Forecasting via Equilibrium State Estimation",
            "authors": "Beinan Xu, Andy Song, Jiti Gao, Feng Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2026/events/2026SpotlightPosters"
          },
          {
            "title": "LOTTERY: Learning from Reference-Only Samples in Two-Sample Testing under Size Asymmetry",
            "authors": "Xunye Tian, Zhijian Zhou, Liuhua Peng, Feng Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://iclr.cc/virtual/2026/calendar"
          },
          {
            "title": "Are Two Datasets Close Enough With Statistical Significance? A Kernel Distributional Closeness Testing Approach",
            "authors": "Zhijian Zhou, Liuhua Peng, Xunye Tian, Feng Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/html/2507.12843"
          },
          {
            "title": "FedReLa: Imbalanced Federated Learning via Re-Labeling",
            "authors": "Guangzheng Hu, Patricia Menéndez, Feng Liu, Mingming Gong, Guanghui Wang, Liuhua Peng",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2026/calendar"
          },
          {
            "title": "FakeWorld 1.0: An Omni-modal Benchmark for Fake Media and Content",
            "authors": "Yifeng Gao, Yifan Ding, Li Wang, Feida Huang, Ye Sun, Yixu Wang, Xin Wang, Yutao Wu, Hanxun Huang, Yunhao Feng, Yingshui Tan, Xingjun Ma, Yu-Gang Jiang",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2026/poster/63697"
          },
          {
            "title": "Just Ask: Curious Code Agents Reveal System Prompts in Frontier LLMs",
            "authors": "Xiang Zheng, Yutao Wu, Hanxun Huang, Yige Li, Xingjun Ma, Bo Li, Yu-Gang Jiang, Cong Wang",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2026/poster/61428"
          },
          {
            "title": "Multilingual Unlearning in LLMs: Transfer, Dynamics, and Reversibility",
            "authors": "Chaoyi Xiang, Olga Ohrimenko, Benjamin I. P. Rubinstein, Lea Frermann",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2026/poster/64258"
          }
        ]
      },
      {
        "shortName": "ACL",
        "name": "Annual Meeting of the Association for Computational Linguistics (ACL)",
        "date": "2–7 July 2026",
        "location": "San Diego, USA",
        "publications": [
          {
            "title": "EvoTool: Self-Evolving Tool-Use Policy Optimization in LLM Agents via Blame-Aware Mutation and Diversity-Aware Selection",
            "authors": "Shuo Yang, Soyeon Caren Han, Xueqi Ma, Yan Li, Mohammad Reza Ghasemi Madani, Eduard Hovy",
            "venue": "Annual Meeting of the Association for Computational Linguistics (ACL)",
            "url": "https://aclanthology.org/2026.acl-long.2016/"
          },
          {
            "title": "ALIGN: Word Association Learning for Cultural Alignment in Large Language Models",
            "authors": "Chunhua Liu, Kabir Manandhar Shrestha, Sukai Huang",
            "venue": "Annual Meeting of the Association for Computational Linguistics (ACL)",
            "url": "https://arxiv.org/abs/2508.13426"
          },
          {
            "title": "Towards Efficient Large Language Model Serving: A Survey on System-Aware KV Cache Optimization",
            "authors": "Jiantong Jiang, Peiyu Yang, Rui Zhang, Feng Liu",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2026",
            "url": "https://arxiv.org/html/2607.08057"
          },
          {
            "title": "Article and Comment Frames Shape the Quality of Online Comments",
            "authors": "Matteo Guida, Yulia Otmakhova, Eduard Hovy, Lea Frermann",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2026",
            "url": "https://arxiv.org/abs/2603.27889"
          }
        ]
      },
      {
        "shortName": "WWW",
        "name": "ACM Web Conference (WWW)",
        "date": "29 June–3 July 2026",
        "location": "Dubai, UAE",
        "publications": [
          {
            "title": "From Newborn to Impact: Bias-Aware Citation Prediction",
            "authors": "Mingfei Lu, Mengjia Wu, Jiawei Xu, Weikai Li, Feng Liu, Ying Ding, Yizhou Sun, Jie Lu, Yi Zhang",
            "venue": "ACM Web Conference (WWW)",
            "url": "https://dl.acm.org/doi/10.1145/3774904.3792702"
          }
        ]
      },
      {
        "shortName": "CVPR",
        "name": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
        "date": "2–6 June 2026",
        "location": "Denver, USA",
        "publications": [
          {
            "title": "A Unified Perspective on Adversarial Membership Manipulation in Vision Models",
            "authors": "Ruize Gao, Kaiwen Zhou, Yongqiang Chen, Feng Liu",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Gao_A_Unified_Perspective_on_Adversarial_Membership_Manipulation_in_Vision_Models_CVPR_2026_paper.pdf"
          },
          {
            "title": "Prime Once, then Reprogram Locally: An Efficient Alternative to Black-Box Service Model Adaptation",
            "authors": "Yunbei Zhang, Chengyi Cai, Feng Liu, Jihun Hamm",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://arxiv.org/html/2604.01474"
          },
          {
            "title": "Neural Distribution Prior for LiDAR Out-of-Distribution Detection",
            "authors": "Zizhao Li, Zhengkang Xiang, Jiayang Ao, Feng Liu, Joseph West, Kourosh Khoshelham",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://arxiv.org/abs/2604.09232"
          }
        ]
      },
      {
        "shortName": "ICLR",
        "name": "International Conference on Learning Representations (ICLR)",
        "date": "23–27 April 2026",
        "location": "Rio de Janeiro, Brazil",
        "publications": [
          {
            "title": "On the Bayes Inconsistency of Disagreement Discrepancy Surrogates",
            "authors": "Neil G. Marchant, Andrew C. Cullen, Feng Liu, Sarah Erfani",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://iclr.cc/virtual/2026/poster/10009086"
          },
          {
            "title": "Toward Universal and Transferable Jailbreak Attacks on Vision-Language Models",
            "authors": "Kaiyuan Cui, Yige Li, Yutao Wu, Xingjun Ma, Sarah Erfani, Christopher Leckie, Hanxun Huang",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://arxiv.org/html/2602.01025v1"
          },
          {
            "title": "CARPRT: Class-Aware Zero-Shot Prompt Reweighting for Vision-Language Model",
            "authors": "Ruijiang Dong, Zesheng Ye, Jianzhong Qi, Lei Feng, Feng Liu, Gang Niu, Masashi Sugiyama",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://proceedings.iclr.cc/paper_files/paper/2026"
          },
          {
            "title": "Unlearning Evaluation through Subset Statistical Independence",
            "authors": "Chenhao Zhang, Muxing Li, Feng Liu, Weitong Chen, Miao Xu",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://arxiv.org/abs/2603.00587"
          },
          {
            "title": "GHOST: Hallucination-Inducing Image Generation for Multimodal LLMs",
            "authors": "Aryan Yazdan Parast, Parsa Hosseini, Hesam Asadollahzadeh, Arshia Soltani Moakhar, Basim Azam, Soheil Feizi, Naveed Akhtar",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://arxiv.org/abs/2509.25178"
          },
          {
            "title": "ToolTree: Efficient LLM Tool Planning via Dual-Feedback Monte Carlo Tree Search and Bidirectional Pruning",
            "authors": "Shuo Yang, Caren Han, Yihao Ding, Shuhe Wang, Eduard Hovy",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://iclr.cc/virtual/2026/poster/10010656"
          },
          {
            "title": "Pixel-Level Residual Diffusion Transformer: Scalable 3D CT Volume Generation",
            "authors": "Zhenkai Zhang, Markus Hiller, Krista A. Ehinger, Tom Drummond",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://arxiv.org/abs/2606.20112"
          }
        ]
      },
      {
        "shortName": "CHI",
        "name": "ACM Conference on Human Factors in Computing Systems (CHI)",
        "date": "13–17 April 2026",
        "location": "Barcelona, Spain",
        "publications": [
          {
            "title": "One Body, Many Minds: Exploring Design Frictions and Considerations for Multi-Agentic Systems in Human-Robot Interaction",
            "authors": "Sarah Schömbs, Yan Zhang, Canghai Wang, Wafa Johal",
            "venue": "Extended Abstracts of the 2026 ACM CHI Conference on Human Factors in Computing Systems",
            "url": "https://dl.acm.org/doi/10.1145/3772363.3799366"
          },
          {
            "title": "Oops, I Did It Again (But I Know It): Robot Failure Consistency and Awareness in Human-Robot Collaboration",
            "authors": "Ramtin Tabatabaei, Vassilis Kostakos, Wafa Johal",
            "venue": "ACM Conference on Human Factors in Computing Systems (CHI)",
            "url": "https://dl.acm.org/doi/10.1145/3643834.3661559"
          },
          {
            "title": "Modelling Visuo-Haptic Perception Change in Size Estimation Tasks",
            "authors": "Jian Zhang, Wafa Johal, Jarrod Knibbe",
            "venue": "ACM Conference on Human Factors in Computing Systems (CHI)",
            "url": "https://dl.acm.org/doi/10.1145/3772318.3791140"
          }
        ]
      },
      {
        "shortName": "AAAI",
        "name": "AAAI Conference on Artificial Intelligence (AAAI)",
        "date": "20–27 January 2026",
        "location": "Singapore",
        "publications": [
          {
            "title": "Coarse-to-Fine Open-Set Graph Node Classification with Large Language Models",
            "authors": "Xueqi Ma, Xingjun Ma, Sarah Monazam Erfani, Danilo Mandic, James Bailey",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://ojs.aaai.org/index.php/AAAI/article/view/40996"
          },
          {
            "title": "Generalising Traffic Forecasting to Regions without Traffic Observations",
            "authors": "Xinyu Su, Majid Sarvi, Feng Liu, Egemen Tanin, Jianzhong Qi",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://ojs.aaai.org/index.php/AAAI/article/view/38607"
          },
          {
            "title": "Scalable Semi-supervised Community Search via Graph Transformer on Attributed Heterogeneous Information Networks",
            "authors": "Linlin Ding, Zhaosong Zhao, Mo Li, Yishan Pan, Xin Wang, Renata Borovica-Gajic",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://ojs.aaai.org/index.php/AAAI/article/view/38485"
          },
          {
            "title": "Control Illusion: The Failure of Instruction Hierarchies in Large Language Models",
            "authors": "Yilin Geng, Haonan Li, Honglin Mu, Xudong Han, Timothy Baldwin, Omri Abend, Eduard Hovy, Lea Frermann",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://ojs.aaai.org/index.php/AAAI/article/view/40339"
          },
          {
            "title": "Scalable Solutions to Zero-Sum Partially Observable Stochastic Games Through Belief Aggregation with Approximation Guarantees",
            "authors": "Kim Hammar, Tansu Alpcan",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://ojs.aaai.org/index.php/AAAI/article/view/38750"
          }
        ]
      }
    ]
  },
  {
    "year": 2025,
    "groups": [
      {
        "shortName": "NeurIPS",
        "name": "Conference on Neural Information Processing Systems (NeurIPS)",
        "date": "2–7 December 2025",
        "location": "San Diego, USA",
        "publications": [
          {
            "title": "Cognitive Mirrors: Exploring the Diverse Functional Roles of Attention Heads in LLM Reasoning",
            "authors": "Xueqi Ma, Jun Wang, Yanbei Jiang, Sarah Erfani, Tongliang Liu, James Bailey",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-0810"
          },
          {
            "title": "Fortifying Time Series: DTW-Certified Robust Anomaly Detection",
            "authors": "Shijie Liu, Tansu Alpcan, Christopher Leckie, Sarah Erfani",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-5524"
          },
          {
            "title": "Practical Kernel Selection for Kernel-based Conditional Independence Test",
            "authors": "Wenjie Wang, Mingming Gong, Biwei Huang, James Bailey, Bo Han, Kun Zhang, Feng Liu",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-1650"
          },
          {
            "title": "DUAL: Learning Diverse Kernels for Aggregated Two-sample and Independence Testing",
            "authors": "Zhijian Zhou, Xunye Tian, Liuhua Peng, Chao Lei, Antonin Schrab, Danica J. Sutherland, Feng Liu",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-4353"
          },
          {
            "title": "Anchor-based Maximum Discrepancy for Relative Similarity Testing",
            "authors": "Zhijian Zhou, Liuhua Peng, Xunye Tian, Feng Liu",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-5221"
          },
          {
            "title": "Long-tailed Recognition with Model Rebalancing",
            "authors": "JIAAN LUO, Feng Hong, Qiang Hu, Xiaofeng Cao, Feng Liu, Jiangchao Yao",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-4508"
          },
          {
            "title": "Physics-Driven Spatiotemporal Modeling for AI-Generated Video Detection",
            "authors": "Shuhai Zhang, ZiHao Lian, Jiahao Yang, Daiyuan Li, Guoxuan Pang, Feng Liu, Bo Han, Shutao Li, Mingkui Tan",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-5810"
          },
          {
            "title": "Generative Model Inversion Through the Lens of the Manifold Hypothesis",
            "authors": "Xiong Peng, Bo Han, Fengfei Yu, Tongliang Liu, Feng Liu, Mingyuan Zhou",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-2375"
          },
          {
            "title": "Revealing Multimodal Causality with Large Language Models",
            "authors": "Jin Li, Shoujin Wang, Qi Zhang, Feng Liu, Tongliang Liu, Longbing Cao, Shui Yu, Fang Chen",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-3395"
          },
          {
            "title": "Towards Accurate Time Series Forecasting via Implicit Decoding",
            "authors": "Xinyu Li, Yuchen Luo, Hao Wang, Haoxuan Li, Liuhua Peng, Feng Liu, Yandong Guo, Kun Zhang, Mingming Gong",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-0337"
          },
          {
            "title": "CymbaDiff: Structured Spatial Diffusion for Sketch-based 3D Semantic Urban Scene Generation",
            "authors": "Li Liang, Bo Miao, Xinyu Wang, NAVEED AKHTAR, Jordan Vice, Ajmal Mian",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-2710"
          },
          {
            "title": "What is Your Data Worth to GPT? LLM-Scale Data Valuation with Influence Functions",
            "authors": "Sang Choe, Hwijeen Ahn, Juhan Bae, Kewen Zhao, Youngseog Chung, Adithya Pratapa, Willie Neiswanger, Emma Strubell, Teruko Mitamura, Jeff Schneider, Eduard Hovy, Roger Grosse, Eric Xing",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-4883"
          },
          {
            "title": "BackdoorLLM: A Comprehensive Benchmark for Backdoor Attacks and Defenses on Large Language Models",
            "authors": "Yige Li, Hanxun Huang, Yunhan Zhao, Xingjun Ma, Jun Sun",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-0771"
          },
          {
            "title": "Zero-Shot Performance Prediction for Probabilistic Scaling Laws",
            "authors": "Viktoria Schram, Markus Hiller, Daniel Beck, Trevor Cohn",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-0166"
          },
          {
            "title": "AdaptDel: Adaptable Deletion Rate Randomized Smoothing for Certified Robustness",
            "authors": "Zhuoqun Huang, Neil G. Marchant, Olga Ohrimenko, Benjamin I. P. Rubinstein",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/4bc4dd06a34c17dc247dc3a6e50d1dc7-Abstract-Conference.html"
          },
          {
            "title": "A Novel General Framework for Sharp Lower Bounds in Succinct Stochastic Bandits",
            "authors": "Guo Zeng, Jean Honorio",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/085713-0898"
          }
        ]
      },
      {
        "shortName": "EMNLP",
        "name": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
        "date": "4–9 November 2025",
        "location": "Suzhou, China",
        "publications": [
          {
            "title": "Zero-Shot Privacy-Aware Text Rewriting via Iterative Tree Search",
            "authors": "Shuo Huang, Xingliang Yuan, Gholamreza Haffari, Lizhen Qu",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2025",
            "url": "https://doi.org/10.18653/v1/2025.findings-emnlp.488"
          },
          {
            "title": "NAP2: A Benchmark for Naturalness and Privacy-Preserving Text Rewriting by Learning from Human",
            "authors": "Shuo Huang, William Maclean, Xiaoxi Kang, Qiongkai Xu, Zhuang Li, Xingliang Yuan, Gholamreza Haffari, Lizhen Qu",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2025",
            "url": "https://doi.org/10.18653/v1/2025.findings-emnlp.476"
          }
        ]
      },
      {
        "shortName": "ICCV",
        "name": "IEEE/CVF International Conference on Computer Vision (ICCV)",
        "date": "19–23 October 2025",
        "location": "Honolulu, USA",
        "publications": [
          {
            "title": "MFT-VITON: High-Fidelity Virtual Try-On with Minimal Input via a Mask-Free Transformer-Diffusion Model",
            "authors": "Zhenchen Wan, Yanwu Xu, Dongting Hu, Weilun Cheng, Tianxi Chen, Zhaoqing Wang, Feng Liu, Tongliang Liu, Mingming Gong",
            "venue": "IEEE/CVF International Conference on Computer Vision (ICCV)",
            "url": "https://doi.org/10.1109/iccvw69036.2025.00210"
          },
          {
            "title": "DDB: Diffusion Driven Balancing to Address Spurious Correlations",
            "authors": "Aryan Yazdan Parast, Basim Azam, Naveed Akhtar",
            "venue": "IEEE/CVF International Conference on Computer Vision (ICCV)",
            "url": "https://doi.org/10.1109/iccv51701.2025.01628"
          },
          {
            "title": "Safety Without Semantic Disruptions: Editing-free Safe Image Generation via Context-preserving Dual Latent Reconstruction",
            "authors": "Jordan Vice, Naveed Akhtar, Mubarak Shah, Richard Hartley, Ajmal Mian",
            "venue": "IEEE/CVF International Conference on Computer Vision (ICCV)",
            "url": "https://doi.org/10.1109/iccvw69036.2025.00243"
          },
          {
            "title": "DAA*: Deep Angular A Star for Image-Based Path Planning",
            "authors": "Zhiwei Xu",
            "venue": "IEEE/CVF International Conference on Computer Vision (ICCV)",
            "url": "https://doi.org/10.1109/iccv51701.2025.02345"
          }
        ]
      },
      {
        "shortName": "ACL",
        "name": "Annual Meeting of the Association for Computational Linguistics (ACL)",
        "date": "27 July–1 August 2025",
        "location": "Vienna, Austria",
        "publications": [
          {
            "title": "TUBA: Cross-Lingual Transferability of Backdoor Attacks in LLMs with Instruction Tuning",
            "authors": "Xuanli He, Jun Wang, Qiongkai Xu, Pasquale Minervini, Pontus Stenetorp, Benjamin I. P. Rubinstein, Trevor Cohn",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2025",
            "url": "https://doi.org/10.18653/v1/2025.findings-acl.848"
          },
          {
            "title": "'No' Matters: Out-of-Distribution Detection in Multimodality Long Dialogue",
            "authors": "Rena Wei Gao, Xuetong Wu, Siwen Luo, Caren Han, Feng Liu",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2025",
            "url": "https://www.researchgate.net/publication/385443223_'No'_Matters_Out-of-Distribution_Detection_in_Multimodality_Long_Dialogue"
          },
          {
            "title": "Packing Analysis: Packing Is More Appropriate for Large Models or Datasets in Supervised Fine-tuning",
            "authors": "Shuhe Wang, Guoyin Wang, Yizhong Wang, Jiwei Li, Eduard Hovy, Chen Guo",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2025",
            "url": "https://doi.org/10.18653/v1/2025.findings-acl.256"
          },
          {
            "title": "Decomposed Opinion Summarization with Verified Aspect-Aware Modules",
            "authors": "Miao Li, Jey Han Lau, Eduard Hovy, Mirella Lapata",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2025",
            "url": "https://doi.org/10.18653/v1/2025.findings-acl.1273"
          },
          {
            "title": "MAGIC-VQA: Multimodal And Grounded Inference with Commonsense Knowledge for Visual Question Answering",
            "authors": "Shuo Yang, Caren Han, Siwen Luo, Eduard Hovy",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2025",
            "url": "https://doi.org/10.18653/v1/2025.findings-acl.872"
          }
        ]
      },
      {
        "shortName": "ICML",
        "name": "International Conference on Machine Learning (ICML)",
        "date": "13–19 July 2025",
        "location": "Vancouver, Canada",
        "publications": [
          {
            "title": "Position: Certified Robustness Does Not (Yet) Imply Model Security",
            "authors": "Andrew Craig Cullen, Paul Montague, Sarah Monazam Erfani, Benjamin I. P. Rubinstein",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v267/cullen25a.html"
          },
          {
            "title": "X-Transfer Attacks: Towards Super Transferable Adversarial Attacks on CLIP",
            "authors": "Hanxun Huang, Sarah Monazam Erfani, Yige Li, Xingjun Ma, James Bailey",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v267/huang25h.html"
          },
          {
            "title": "Learning Imbalanced Data with Beneficial Label Noise",
            "authors": "Guangzheng Hu, Feng Liu, Mingming Gong, Guanghui Wang, Liuhua Peng",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v267/hu25p.html"
          },
          {
            "title": "Understanding Model Reprogramming for CLIP via Decoupling Visual Prompts",
            "authors": "Chengyi Cai, Zesheng Ye, Lei Feng, Jianzhong Qi, Feng Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v267/cai25i.html"
          },
          {
            "title": "Sample-Specific Noise Injection For Diffusion-Based Adversarial Purification",
            "authors": "Yuhao Sun, Jiacheng Zhang, Zesheng Ye, Chaowei Xiao, Feng Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v267/sun25ac.html"
          },
          {
            "title": "One Stone, Two Birds: Enhancing Adversarial Defense Through the Lens of Distributional Discrepancy",
            "authors": "Jiacheng Zhang, Benjamin I.P. Rubinstein, Jingfeng Zhang, Feng Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/pdf/2503.02169"
          },
          {
            "title": "A Closer Look at Backdoor Attacks on CLIP",
            "authors": "Shuo He, Zhifang Zhang, Feng Liu, Roy Ka-Wei Lee, Bo An, Lei Feng",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v267/he25v.html"
          },
          {
            "title": "GRU: Mitigating the Trade-off between Unlearning and Retention for Large Language Models",
            "authors": "Yue Wang, Qizhou Wang, Feng Liu, Wei Huang, Yali Du, Xiaojiang Du, Bo Han",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v267/wang25de.html"
          },
          {
            "title": "BDetCLIP: Multimodal Prompting Contrastive Test-Time Backdoor Detection",
            "authors": "Yuwei Niu, Shuo He, Qi Wei, Zongyu Wu, Feng Liu, Lei Feng",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://www.researchgate.net/publication/380894926_BDetCLIP_Multimodal_Prompting_Contrastive_Test-Time_Backdoor_Detection"
          },
          {
            "title": "Exploiting Presentative Feature Distributions for Parameter-Efficient Continual Learning of Large Language Models",
            "authors": "Xin Cheng, Jiabo Ye, Haiyang Xu, Ming Yan, Ji Zhang, Feng Liu, Fei Huang, Lei Feng",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://icml.cc/virtual/2025/poster/46354"
          },
          {
            "title": "CALM: Consensus-Aware Localized Merging for Multi-Task Learning",
            "authors": "Kunda Yan, Min Zhang, Sen Cui, Zikun Qu, Bo Jiang, Feng Liu, Changshui Zhang",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://pure.ecnu.edu.cn/en/publications/calm-consensus-aware-localized-merging-for-multi-task-learning/"
          }
        ]
      },
      {
        "shortName": "CVPR",
        "name": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
        "date": "11–15 June 2025",
        "location": "Nashville, USA",
        "publications": [
          {
            "title": "NLPrompt: Noise-Label Prompt Learning for Vision-Language Models",
            "authors": "Bikang Pan, Qun Li, Xiaoying Tang, Wei Huang, Zhen Fang, Feng Liu, Jingya Wang, Jingyi Yu, Ye Shi",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52734.2025.01859"
          },
          {
            "title": "Plug-and-Play Interpretable Responsible Text-to-Image Generation via Dual-Space Multi-facet Concept Control",
            "authors": "Basim Azam, Naveed Akhtar",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52734.2025.00283"
          },
          {
            "title": "GO-N3RDet: Geometry Optimized NeRF-enhanced 3D Object Detector",
            "authors": "Zechuan Li, Hongshan Yu, Yihao Ding, Jinhao Qiao, Basim Azam, Naveed Akhtar",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52734.2025.02534"
          },
          {
            "title": "Beyond Human Perception: Understanding Multi-Object World from Monocular View",
            "authors": "Keyu Guo, Yongle Huang, Shijie Sun, Xiangyu Song, Mingtao Feng, Zedong Liu, Huansheng Song, Tiantian Wang, Jianxin Li, Naveed Akhtar, Ajmal Mian",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://openaccess.thecvf.com/content/CVPR2025/papers/Guo_Beyond_Human_Perception_Understanding_Multi-Object_World_from_Monocular_View_CVPR_2025_paper.pdf"
          },
          {
            "title": "Mono3DVLT: Monocular-Video-Based 3D Visual Language Tracking",
            "authors": "Hongkai Wei, Yang Yang, Shijie Sun, Mingtao Feng, Xiangyu Song, Qi Lei, Hongli Hu, Rong Wang, Huansheng Song, Naveed Akhtar, Ajmal Saeed Mian",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52734.2025.01296"
          },
          {
            "title": "Towards Million-Scale Adversarial Robustness Evaluation With Stronger Individual Attacks",
            "authors": "Yong Xie, Weijie Zheng, Hanxun Huang, Guangnan Ye, Xingjun Ma",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52734.2025.02859"
          }
        ]
      },
      {
        "shortName": "WWW",
        "name": "ACM Web Conference (WWW)",
        "date": "28 April–2 May 2025",
        "location": "Sydney, Australia",
        "publications": [
          {
            "title": "50 Shades of Deceptive Patterns: A Unified Taxonomy, Multimodal Detection, and Security Implications",
            "authors": "Zewei Shi, Ruoxi Sun, Jieshan Chen, Jiamou Sun, Minhui Xue, Yansong Gao, Feng Liu, Xingliang Yuan",
            "venue": "ACM Web Conference (WWW)",
            "url": "https://doi.org/10.1145/3696410.3714593"
          },
          {
            "title": "Dynamic Graph Unlearning: A General and Efficient Post-Processing Method via Gradient Transformation",
            "authors": "He Zhang, Bang Wu, Xiangwen Yang, Xingliang Yuan, Xiaoning Liu, Xun Yi",
            "venue": "ACM Web Conference (WWW)",
            "url": "https://doi.org/10.1145/3696410.3714911"
          },
          {
            "title": "FedMobile: Enabling Knowledge Contribution-aware Multi-modal Federated Learning with Incomplete Modalities",
            "authors": "Yi Liu, Cong Wang, Xingliang Yuan",
            "venue": "ACM Web Conference (WWW)",
            "url": "https://doi.org/10.1145/3696410.3714623"
          }
        ]
      },
      {
        "shortName": "CHI",
        "name": "ACM Conference on Human Factors in Computing Systems (CHI)",
        "date": "26 April–1 May 2025",
        "location": "Yokohama, Japan",
        "publications": [
          {
            "title": "Illusion Spaces in VR: The Interplay Between Size and Taper Angle Perception in Grasping",
            "authors": "Jian Zhang, Wafa Johal, Jarrod Knibbe",
            "venue": "ACM Conference on Human Factors in Computing Systems (CHI)",
            "url": "https://doi.org/10.1145/3706598.3714162"
          },
          {
            "title": "Can you pass that tool?: Implications of Indirect Speech in Physical Human-Robot Collaboration",
            "authors": "Yan Zhang, Tharaka Sachintha Ratnayake, Cherie Sew, Jarrod Knibbe, Jorge Goncalves, Wafa Johal",
            "venue": "ACM Conference on Human Factors in Computing Systems (CHI)",
            "url": "https://doi.org/10.1145/3706598.3713780"
          }
        ]
      },
      {
        "shortName": "ICLR",
        "name": "International Conference on Learning Representations (ICLR)",
        "date": "24–28 April 2025",
        "location": "Singapore",
        "publications": [
          {
            "title": "Multi-level Certified Defense Against Poisoning Attacks in Offline Reinforcement Learning",
            "authors": "Shijie Liu, Andrew C. Cullen, Paul Montague, Sarah Erfani, Benjamin I. P. Rubinstein",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://www.researchgate.net/publication/392134094_Multi-level_Certified_Defense_Against_Poisoning_Attacks_in_Offline_Reinforcement_Learning"
          },
          {
            "title": "Detecting Backdoor Samples in Contrastive Language Image Pretraining",
            "authors": "Hanxun Huang, Sarah Monazam Erfani, Yige Li, Xingjun Ma, James Bailey",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://github.com/HanxunH/Detect-CLIP-Backdoor-Samples"
          },
          {
            "title": "Endowing Visual Reprogramming with Adversarial Robustness",
            "authors": "Shengjie Zhou, Xin Cheng, Haiyang Xu, Ming Yan, Tao Xiang, Feng Liu, Lei Feng",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://openreview.net/forum?id=OuLgaHEmzi"
          },
          {
            "title": "Attribute-based Visual Reprogramming for Vision-Language Models",
            "authors": "Chengyi Cai, Zesheng Ye, Lei Feng, Jianzhong Qi, Feng Liu",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://liner.com/review/attributebased-visual-reprogramming-for-visionlanguage-models"
          },
          {
            "title": "Deep Kernel Relative Test for Machine-generated Text Detection",
            "authors": "Yiliao Song, Zhenqiao Yuan, Shuhai Zhang, Zhen Fang, Jun Yu, Feng Liu",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://openreview.net/forum?id=z9j7wctoGV"
          },
          {
            "title": "AI2TALE: An Innovative Information Theory-based Approach for Learning to Localize Phishing Attacks",
            "authors": "Van Nguyen, Tingmin Wu, Xingliang Yuan, Marthie Grobler, Surya Nepal, Carsten Rudolph",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/3a819a53408e20b75d1954bf617ccc0a-Abstract-Conference.html"
          }
        ]
      },
      {
        "shortName": "AAAI",
        "name": "AAAI Conference on Artificial Intelligence (AAAI)",
        "date": "25 February–4 March 2025",
        "location": "Philadelphia, USA",
        "publications": [
          {
            "title": "Skip Mamba Diffusion for Monocular 3D Semantic Scene Completion",
            "authors": "Li Liang, Naveed Akhtar, Jordan Vice, Xiangrui Kong, Ajmal Saeed Mian",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v39i5.32547"
          },
          {
            "title": "TCAM-Diff: Triplane-Aware Cross-Attention Medical Diffusion Model",
            "authors": "Zhenkai Zhang, Krista A. Ehinger, Tom Drummond",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v39i21.34433"
          }
        ]
      }
    ]
  },
  {
    "year": 2024,
    "groups": [
      {
        "shortName": "NeurIPS",
        "name": "Conference on Neural Information Processing Systems (NeurIPS)",
        "date": "9–15 December 2024",
        "location": "Vancouver, Canada",
        "publications": [
          {
            "title": "Certified Adversarial Robustness via Randomized α-Smoothing for Regression Models",
            "authors": "Aref Miri Rekavandi, Farhad Farokhi, Olga Ohrimenko, Benjamin I. P. Rubinstein",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper_files/paper/2024/hash/f21a76d688be0553c943a6b6c1d4bb1f-Abstract-Conference.html"
          },
          {
            "title": "Bayesian-guided Label Mapping for Visual Reprogramming",
            "authors": "Chengyi Cai, Zesheng Ye, Lei Feng, Jianzhong Qi, Feng Liu",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/079017-0561"
          },
          {
            "title": "In-N-Out: Lifting 2D Diffusion Prior for 3D Object Removal via Tuning-Free Latents Alignment",
            "authors": "Dongting Hu, Huan Fu, Jiaxian Guo, Liuhua Peng, Tingjin Chu, Feng Liu, Tongliang Liu, Mingming Gong",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/079017-1454"
          },
          {
            "title": "Pseudo-Private Data Guided Model Inversion Attacks",
            "authors": "Xiong Peng, Bo Han, Feng Liu, Tongliang Liu, Mingyuan Zhou",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/079017-1051"
          },
          {
            "title": "Unveiling Causal Reasoning in Large Language Models: Reality or Mirage?",
            "authors": "Haoang Chi, He Li, Wenjing Yang, Feng Liu, Long Lan, Xiaoguang Ren, Tongliang Liu, Bo Han",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://arxiv.org/pdf/2506.21215"
          },
          {
            "title": "Mind the Gap Between Prototypes and Images in Cross-domain Finetuning",
            "authors": "Hongduan Tian, Feng Liu, Zhanke Zhou, Tongliang Liu, Chengqi Zhang, Bo Han",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/079017-0359"
          },
          {
            "title": "Perceiving Longer Sequences With Bi-Directional Cross-Attention Transformers",
            "authors": "Markus Hiller, Krista A. Ehinger, Tom Drummond",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/079017-2985"
          }
        ]
      },
      {
        "shortName": "EMNLP",
        "name": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
        "date": "12–16 November 2024",
        "location": "Miami, USA",
        "publications": [
          {
            "title": "CERT-ED: Certifiably Robust Text Classification for Edit Distance",
            "authors": "Zhuoqun Huang, Neil G Marchant, Olga Ohrimenko, Benjamin I. P. Rubinstein",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2024",
            "url": "https://doi.org/10.18653/v1/2024.findings-emnlp.635"
          }
        ]
      },
      {
        "shortName": "KDD",
        "name": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
        "date": "25–29 August 2024",
        "location": "Barcelona, Spain",
        "publications": [
          {
            "title": "BadSampler: Harnessing the Power of Catastrophic Forgetting to Poison Byzantine-robust Federated Learning",
            "authors": "Yi Liu, Cong Wang, Xingliang Yuan",
            "venue": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
            "url": "https://doi.org/10.1145/3637528.3671879"
          }
        ]
      },
      {
        "shortName": "ICML",
        "name": "International Conference on Machine Learning (ICML)",
        "date": "21–27 July 2024",
        "location": "Vienna, Austria",
        "publications": [
          {
            "title": "Visual-Text Cross Alignment: Refining the Similarity Score in Vision-Language Models",
            "authors": "Jinhao Li, Haopeng Li, Sarah Monazam Erfani, Lei Feng, James Bailey, Feng Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v235/li24ag.html"
          },
          {
            "title": "Et Tu Certifications: Robustness Certificates Yield Better Adversarial Examples",
            "authors": "Andrew Craig Cullen, Shijie Liu, Paul Montague, Sarah Monazam Erfani, Benjamin I.P. Rubinstein",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v235/cullen24a.html"
          },
          {
            "title": "Candidate Pseudolabel Learning: Enhancing Vision-Language Models by Prompt Tuning with Unlabeled Data",
            "authors": "Jiahan Zhang, Qi Wei, Feng Liu, Lei Feng",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/abs/2406.10502"
          },
          {
            "title": "Sample-specific masks for visual reprogramming-based prompting",
            "authors": "Chengyi Cai, Zesheng Ye, Lei Feng, Jianzhong Qi, Feng Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://openreview.net/forum?id=4sikyurTLX"
          },
          {
            "title": "Improving Accuracy-Robustness Trade-off via Pixel Reweighted Adversarial Training",
            "authors": "Jiacheng Zhang, Feng Liu, Dawei Zhou, Jingfeng Zhang, Tongliang Liu",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/html/2406.00685"
          },
          {
            "title": "MOKD: Cross-domain Finetuning for Few-shot Classification via Maximizing Optimized Kernel Dependence",
            "authors": "Hongduan Tian, Feng Liu, Tongliang Liu, Bo Du, Yiu-ming Cheung, Bo Han",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v235/tian24b.html"
          },
          {
            "title": "Optimal Kernel Choice for Score Function-based Causal Discovery",
            "authors": "Wenjie Wang, Biwei Huang, Feng Liu, Xinge You, Tongliang Liu, Kun Zhang, Mingming Gong",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v235/wang24aa.html"
          }
        ]
      },
      {
        "shortName": "CHI",
        "name": "ACM Conference on Human Factors in Computing Systems (CHI)",
        "date": "11–16 May 2024",
        "location": "Honolulu, USA",
        "publications": [
          {
            "title": "FaceVis: Exploring a Robot's Face for Affective Visualisation Design",
            "authors": "Sarah Schömbs, Jiahe Pan, Yan Zhang, Jorge Goncalves, Wafa Johal",
            "venue": "ACM Conference on Human Factors in Computing Systems (CHI)",
            "url": "https://doi.org/10.1145/3613905.3650910"
          },
          {
            "title": "Robot-Assisted Decision-Making: Unveiling the Role of Uncertainty Visualisation and Embodiment",
            "authors": "Sarah Schömbs, Saumya Pareek, Jorge Goncalves, Wafa Johal",
            "venue": "ACM Conference on Human Factors in Computing Systems (CHI)",
            "url": "https://doi.org/10.1145/3613904.3642911"
          },
          {
            "title": "Out of Place Robot in the Wild: Envisioning Urban Robot Contextual Adaptability Challenges Through a Design Probe",
            "authors": "Xinyan Yu, Tram Thi Minh Tran, Yiyuan Wang, Kristina Mah, Yidan Cao, Stine S Johansen, Wafa Johal, Maria Luce Lupetti, Megan Rose, Markus Rittenbruch, Rodney G Zsolczay, Marius Hoggenmüller",
            "venue": "ACM Conference on Human Factors in Computing Systems (CHI)",
            "url": "https://doi.org/10.1145/3613905.3651002"
          }
        ]
      },
      {
        "shortName": "ICLR",
        "name": "International Conference on Learning Representations (ICLR)",
        "date": "7–11 May 2024",
        "location": "Vienna, Austria",
        "publications": [
          {
            "title": "LDReg: Local Dimensionality Regularized Self-Supervised Learning",
            "authors": "Hanxun Huang, Ricardo J. G. B. Campello, Sarah Monazam Erfani, Xingjun Ma, Michael E. Houle, James Bailey",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://iclr.cc/media/iclr-2024/Slides/17811.pdf"
          },
          {
            "title": "Negative Label Guided OOD Detection with Pretrained Vision-Language Models",
            "authors": "Xue Jiang, Feng Liu, Zhen Fang, Hong Chen, Tongliang Liu, Feng Zheng, Bo Han",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://openreview.net/forum?id=xUO1HXz4an"
          },
          {
            "title": "IMPUS: image morphing with perceptually-uniform sampling using diffusion models",
            "authors": "Zhaoyuan Yang, Zhengyang Yu, Zhiwei Xu, Jaskirat Singh, Jing Zhang, Dylan Campbell, Peter Tu, Richard Hartley",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://arxiv.org/html/2311.06792v2"
          }
        ]
      },
      {
        "shortName": "AAAI",
        "name": "AAAI Conference on Artificial Intelligence (AAAI)",
        "date": "20–27 February 2024",
        "location": "Vancouver, Canada",
        "publications": [
          {
            "title": "Improved MLP Point Cloud Processing with High-Dimensional Positional Encoding",
            "authors": "Yanmei Zou, Hongshan Yu, Zhengeng Yang, Zechuan Li, Naveed Akhtar",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v38i7.28625"
          },
          {
            "title": "Adversarial Purification with the Manifold Hypothesis",
            "authors": "Zhaoyuan Yang, Zhiwei Xu, Jing Zhang, Richard Hartley, Peter Tu",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v38i15.29574"
          },
          {
            "title": "Federated X-armed Bandit",
            "authors": "Wenjie Li, Qifan Song, Jean Honorio, Guang Lin",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v38i12.29267"
          }
        ]
      }
    ]
  },
  {
    "year": 2023,
    "groups": [
      {
        "shortName": "NeurIPS",
        "name": "Conference on Neural Information Processing Systems (NeurIPS)",
        "date": "10–16 December 2023",
        "location": "New Orleans, USA",
        "publications": [
          {
            "title": "RS-Del: Edit Distance Robustness Certificates for Sequence Classifiers via Randomized Deletion",
            "authors": "Zhuoqun Huang, Neil G Marchant, Keane Lucas, Lujo Bauer, Olga Ohrimenko, Benjamin Rubinstein",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/075280-0820"
          },
          {
            "title": "Out-of-distribution Detection Learning with Unreliable Out-of-distribution Sources",
            "authors": "Haotian Zheng, Qizhou Wang, Zhen Fang, Xiaobo Xia, Feng Liu, Tongliang Liu, Bo Han",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/075280-3156"
          },
          {
            "title": "Efficient Adversarial Contrastive Learning via Robustness-Aware Coreset Selection",
            "authors": "Xilie Xu, Jingfeng Zhang, Feng Liu, Masashi Sugiyama, Mohan Kankanhalli",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/075280-3312"
          },
          {
            "title": "Learning to Augment Distributions for Out-of-distribution Detection",
            "authors": "Qizhou Wang, Zhen Fang, Yonggang Zhang, Feng Liu, Yixuan Li, Bo Han",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/075280-3203"
          },
          {
            "title": "Enhancing Adversarial Contrastive Learning via Adversarial Invariant Regularization",
            "authors": "Xilie Xu, Jingfeng Zhang, Feng Liu, Masashi Sugiyama, Mohan Kankanhalli",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/075280-0734"
          }
        ]
      },
      {
        "shortName": "EMNLP",
        "name": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
        "date": "6–10 December 2023",
        "location": "Singapore",
        "publications": [
          {
            "title": "Boot and Switch: Alternating Distillation for Zero-Shot Dense Retrieval",
            "authors": "Fan Jiang, Qiongkai Xu, Tom Drummond, Trevor Cohn",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2023",
            "url": "https://doi.org/10.18653/v1/2023.findings-emnlp.65"
          },
          {
            "title": "Noisy Self-Training with Synthetic Queries for Dense Retrieval",
            "authors": "Fan Jiang, Tom Drummond, Trevor Cohn",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2023",
            "url": "https://doi.org/10.18653/v1/2023.findings-emnlp.803"
          },
          {
            "title": "Summarizing Multiple Documents with Conversational Structure for Meta-Review Generation",
            "authors": "Miao Li, Eduard Hovy, Jey Lau",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2023",
            "url": "https://doi.org/10.18653/v1/2023.findings-emnlp.472"
          },
          {
            "title": "Defining a New NLP Playground",
            "authors": "Sha Li, Chi Han, Pengfei Yu, Carl Edwards, Manling Li, Xingyao Wang, Yi Fung, Charles Yu, Joel Tetreault, Eduard Hovy, Heng Ji",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2023",
            "url": "https://doi.org/10.18653/v1/2023.findings-emnlp.799"
          },
          {
            "title": "Data-efficient Active Learning for Structured Prediction with Partial Annotation and Self-Training",
            "authors": "Zhisong Zhang, Emma Strubell, Eduard Hovy",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2023",
            "url": "https://doi.org/10.18653/v1/2023.findings-emnlp.865"
          },
          {
            "title": "FaLA: Fast Linear Adaptation for Replacing Backbone Models on Edge Devices",
            "authors": "Shuo Huang, Lizhen Qu, Xingliang Yuan, Chunyang Chen",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2023",
            "url": "https://doi.org/10.18653/v1/2023.findings-emnlp.323"
          }
        ]
      },
      {
        "shortName": "ICCV",
        "name": "IEEE/CVF International Conference on Computer Vision (ICCV)",
        "date": "2–6 October 2023",
        "location": "Paris, France",
        "publications": [
          {
            "title": "Partition Speeds Up Learning Implicit Neural Representations Based on Exponential-Increase Hypothesis",
            "authors": "Ke Liu, Feng Liu, Haishuai Wang, Ning Ma, Jiajun Bu, Bo Han",
            "venue": "IEEE/CVF International Conference on Computer Vision (ICCV)",
            "url": "https://doi.org/10.1109/iccv51070.2023.00504"
          }
        ]
      },
      {
        "shortName": "ICML",
        "name": "International Conference on Machine Learning (ICML)",
        "date": "23–29 July 2023",
        "location": "Honolulu, USA",
        "publications": [
          {
            "title": "Detecting Adversarial Data by Probing Multiple Perturbations Using Expected Perturbation Score",
            "authors": "Shuhai Zhang, Feng Liu, Jiahao Yang, Yifan Yang, Changsheng Li, Bo Han, Mingkui Tan",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/abs/2305.16035"
          },
          {
            "title": "Diversity-enhancing Generative Network for Few-shot Hypothesis Adaptation",
            "authors": "Ruijiang Dong, Feng Liu, Haoang Chi, Tongliang Liu, Mingming Gong, Gang Niu, Masashi Sugiyama, Bo Han",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v202/dong23d/dong23d.pdf"
          },
          {
            "title": "Detecting Out-of-distribution Data through In-distribution Class Prior",
            "authors": "Xue Jiang, Feng Liu, Zhen Fang, Hong Chen, Tongliang Liu, Feng Zheng, Bo Han",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v202/jiang23e/jiang23e.pdf"
          },
          {
            "title": "Towards credible visual model interpretation with path attribution",
            "authors": "Naveed Akhtar, Mohammad A. A. K. Jalwana",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v202/akhtar23a.html"
          },
          {
            "title": "Tight Data Access Bounds for Private Top-k Selection",
            "authors": "Hao Wu, Olga Ohrimenko, Anthony Wirth",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v202/wu23q.html"
          },
          {
            "title": "Demystifying Uneven Vulnerability of Link Stealing Attacks against Graph Neural Networks",
            "authors": "He Zhang, Bang Wu, Shuo Wang, Xiangwen Yang, Minhui Xue, Shirui Pan, Xingliang Yuan",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v202/zhang23aq.html"
          },
          {
            "title": "Exact Inference in High-order Structured Prediction",
            "authors": "Chuyang Ke, Jean Honorio",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v202/ke23a.html"
          }
        ]
      },
      {
        "shortName": "ACL",
        "name": "Annual Meeting of the Association for Computational Linguistics (ACL)",
        "date": "9–14 July 2023",
        "location": "Toronto, Canada",
        "publications": [
          {
            "title": "Towards Open-Domain Twitter User Profile Inference",
            "authors": "Haoyang Wen, Zhenxin Xiao, Eduard Hovy, Alexander Hauptmann",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2023",
            "url": "https://doi.org/10.18653/v1/2023.findings-acl.198"
          }
        ]
      },
      {
        "shortName": "CVPR",
        "name": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
        "date": "18–22 June 2023",
        "location": "Vancouver, Canada",
        "publications": [
          {
            "title": "AShapeFormer : Semantics-Guided Object-Level Active Shape Encoding for 3D Object Detection via Transformers",
            "authors": "Zechuan Li, Hongshan Yu, Zhengeng Yang, Tongjia Chen, Naveed Akhtar",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52729.2023.00104"
          },
          {
            "title": "Knowledge Combination to Learn Rotated Detection without Rotated Annotation",
            "authors": "Tianyu Zhu, Bryce Ferenczi, Pulak Purkait, Tom Drummond, Hamid Rezatofighi, Anton van den Hengel",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52729.2023.01489"
          },
          {
            "title": "MEDIC: Remove Model Backdoors via Importance Driven Cloning",
            "authors": "Qiuling Xu, Guanhong Tao, Jean Honorio, Yingqi Liu, Shengwei An, Guangyu Shen, Siyuan Cheng, Xiangyu Zhang",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://openaccess.thecvf.com/content/CVPR2023/html/Xu_MEDIC_Remove_Model_Backdoors_via_Importance_Driven_Cloning_CVPR_2023_paper.html"
          }
        ]
      },
      {
        "shortName": "ICLR",
        "name": "International Conference on Learning Representations (ICLR)",
        "date": "1–5 May 2023",
        "location": "Kigali, Rwanda",
        "publications": [
          {
            "title": "Distilling Cognitive Backdoor Patterns within an Image",
            "authors": "Hanxun Huang, Xingjun Ma, Sarah Monazam Erfani, James Bailey",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://openreview.net/forum?id=S3D9NLzjnQ5"
          },
          {
            "title": "Out-of-distribution Detection with Implicit Outlier Transformation",
            "authors": "Qizhou Wang, Junjie Ye, Feng Liu, Quanyu Dai, Marcus Kalander, Tongliang Liu, Jianye Hao, Bo Han",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://findanexpert.unimelb.edu.au/scholarlywork/1922548-out-of-distribution-detection-with-implicit-outlier-transformation"
          },
          {
            "title": "Re-calibration of feature attributions for model interpretation",
            "authors": "Peiyu Yang, Naveed Akhtar, Zeyi Wen, Mubarak Shah, Ajmal Mian",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://openreview.net/forum?id=WUWJIV2Yxtp"
          }
        ]
      },
      {
        "shortName": "WWW",
        "name": "ACM Web Conference (WWW)",
        "date": "30 April–4 May 2023",
        "location": "Austin, USA",
        "publications": [
          {
            "title": "Training-free Lexical Backdoor Attacks on Language Models",
            "authors": "Yujin Huang, Terry Yue Zhuo, Qiongkai Xu, Han Hu, Xingliang Yuan, Chunyang Chen",
            "venue": "ACM Web Conference (WWW)",
            "url": "https://doi.org/10.1145/3543507.3583348"
          }
        ]
      },
      {
        "shortName": "AAAI",
        "name": "AAAI Conference on Artificial Intelligence (AAAI)",
        "date": "7–14 February 2023",
        "location": "Washington, D.C., USA",
        "publications": [
          {
            "title": "Enhancing the Antidote: Improved Pointwise Certifications against Poisoning Attacks",
            "authors": "Shijie Liu, Andrew C. Cullen, Paul Montague, Sarah M. Erfani, Benjamin I. P. Rubinstein",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v37i7.26065"
          },
          {
            "title": "Local Path Integration for Attribution",
            "authors": "Peiyu Yang, Naveed Akhtar, Zeyi Wen, Ajmal Mian",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v37i3.25422"
          },
          {
            "title": "Rethinking Interpretation: Input-Agnostic Saliency Mapping of Deep Visual Classifiers",
            "authors": "Naveed Akhtar, Mohammad Amir Asim Khan Jalwana",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v37i1.25089"
          },
          {
            "title": "Contrastive Self-Supervised Learning Leads to Higher Adversarial Susceptibility",
            "authors": "Rohit Gupta, Naveed Akhtar, Ajmal Mian, Mubarak Shah",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v37i12.26733"
          }
        ]
      }
    ]
  },
  {
    "year": 2022,
    "groups": [
      {
        "shortName": "EMNLP",
        "name": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
        "date": "7–11 December 2022",
        "location": "Abu Dhabi, UAE",
        "publications": [
          {
            "title": "Foiling Training-Time Attacks on Neural Machine Translation Systems",
            "authors": "Jun Wang, Xuanli He, Benjamin Rubinstein, Trevor Cohn",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2022",
            "url": "https://doi.org/10.18653/v1/2022.findings-emnlp.435"
          }
        ]
      },
      {
        "shortName": "NeurIPS",
        "name": "Conference on Neural Information Processing Systems (NeurIPS)",
        "date": "28 November–9 December 2022",
        "location": "New Orleans, USA",
        "publications": [
          {
            "title": "Double Bubble, Toil and Trouble: Enhancing Certified Robustness Through Transitivity",
            "authors": "Andrew Cullen, Paul Montague, Shijie Liu, Sarah Erfani, Benjamin Rubinstein",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/068431-1388"
          },
          {
            "title": "Unlabelled Sample Compression Schemes for Intersection-Closed Classes and Extremal Classes",
            "authors": "Joachim Rubinstein, Benjamin Rubinstein",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/068431-0950"
          },
          {
            "title": "Watermarking for Out-Of-Distribution Detection",
            "authors": "Qizhou Wang, Feng Liu, Yonggang Zhang, Jing Zhang, Chen Gong, Tongliang Liu, Bo Han",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/068431-1131"
          },
          {
            "title": "Is Out-Of-Distribution Detection Learnable?",
            "authors": "Zhen Fang, Yixuan Li, Jie Lu, Jiahua Dong, Bo Han, Feng Liu",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/068431-2696"
          },
          {
            "title": "On Enforcing Better Conditioned Meta-Learning for Rapid Few-Shot Adaptation",
            "authors": "Markus Hiller, Mehrtash Harandi, Tom Drummond",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/068431-0293"
          },
          {
            "title": "Rethinking Generalization in Few-Shot Classification",
            "authors": "Markus Hiller, Rongkai Ma, Mehrtash Harandi, Tom Drummond",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/068431-0259"
          },
          {
            "title": "Support Recovery in Sparse PCA with Incomplete Data",
            "authors": "Hanbyul Lee, Qifan Song, Jean Honorio",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://doi.org/10.52202/068431-1981"
          }
        ]
      },
      {
        "shortName": "ECCV",
        "name": "European Conference on Computer Vision (ECCV)",
        "date": "23–27 October 2022",
        "location": "Tel Aviv, Israel",
        "publications": [
          {
            "title": "ℓ∞-Robustness and Beyond: Unleashing Efficient Adversarial Training",
            "authors": "Hadi Mohaghegh Dolatabadi, Sarah Erfani, Christopher Leckie",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://scispace.com/pdf/robustness-and-beyond-unleashing-efficient-adversarial-25stqmt5.pdf"
          },
          {
            "title": "Learning Instance and Task-Aware Dynamic Kernels for Few-Shot Learning",
            "authors": "Rongkai Ma, Pengfei Fang, Gil Avraham, Yan Zuo, Tianyu Zhu, Tom Drummond, Mehrtash Harandi",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://doi.org/10.1007/978-3-031-20044-1_15"
          }
        ]
      },
      {
        "shortName": "KDD",
        "name": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
        "date": "14–18 August 2022",
        "location": "Washington, D.C., USA",
        "publications": [
          {
            "title": "Detecting Arbitrary Order Beneficial Feature Interactions for Recommender Systems",
            "authors": "Yixin Su, Yunxiang Zhao, Sarah Erfani, Junhao Gan, Rui Zhang",
            "venue": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
            "url": "https://doi.org/10.1145/3534678.3539238"
          }
        ]
      },
      {
        "shortName": "ICML",
        "name": "International Conference on Machine Learning (ICML)",
        "date": "17–23 July 2022",
        "location": "Baltimore, USA",
        "publications": [
          {
            "title": "Fast and Reliable Evaluation of Adversarial Robustness with Minimum-Margin Attack",
            "authors": "Ruize Gao, Jiongxiao Wang, Kaiwen Zhou, Feng Liu, Binghui Xie, Gang Niu, Bo Han, James Cheng",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v162/gao22i.html"
          },
          {
            "title": "Adversarial Attacks and Defense for Non-Parametric Two-Sample Tests",
            "authors": "Xilie Xu, Jingfeng Zhang, Feng Liu, Masashi Sugiyama, Mohan Kankanhalli",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v162/xu22m.html"
          },
          {
            "title": "Sparse Mixed Linear Regression with Guarantees: Taming an Intractable Problem with Invex Relaxation",
            "authors": "Adarsh Barik, Jean Honorio",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v162/barik22a.html"
          },
          {
            "title": "A Simple Unified Framework for High Dimensional Bandit Problems",
            "authors": "Wenjie Li, Adarsh Barik, Jean Honorio",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v162/li22a.html"
          }
        ]
      },
      {
        "shortName": "CVPR",
        "name": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
        "date": "19–24 June 2022",
        "location": "New Orleans, USA",
        "publications": [
          {
            "title": "Deformation and Correspondence Aware Unsupervised Synthetic-to-Real Scene Flow Estimation for Point Clouds",
            "authors": "Zhao Jin, Yinjie Lei, Naveed Akhtar, Haifeng Li, Munawar Hayat",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52688.2022.00709"
          },
          {
            "title": "Implicit Motion Handling for Video Camouflaged Object Detection",
            "authors": "Xuelian Cheng, Huan Xiong, Deng-Ping Fan, Yiran Zhong, Mehrtash Harandi, Tom Drummond, Zongyuan Ge",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52688.2022.01349"
          },
          {
            "title": "Contrastive Conditional Neural Processes",
            "authors": "Zesheng Ye, Lina Yao",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr52688.2022.00946"
          }
        ]
      },
      {
        "shortName": "ACL",
        "name": "Annual Meeting of the Association for Computational Linguistics (ACL)",
        "date": "22–27 May 2022",
        "location": "Dublin, Ireland",
        "publications": [
          {
            "title": "An Interpretable Neuro-Symbolic Reasoning Framework for Task-Oriented Dialogue Generation",
            "authors": "Shiquan Yang, Rui Zhang, Sarah Erfani, Jey Han Lau",
            "venue": "Annual Meeting of the Association for Computational Linguistics (ACL)",
            "url": "https://doi.org/10.18653/v1/2022.acl-long.338"
          }
        ]
      },
      {
        "shortName": "ICLR",
        "name": "International Conference on Learning Representations (ICLR)",
        "date": "25–29 April 2022",
        "location": "Online",
        "publications": [
          {
            "title": "Meta Discovery: Learning to Discover Novel Classes given Very Limited Data",
            "authors": "Haoang Chi, Feng Liu, Bo Han, Wenjing Yang, Long Lan, Tongliang Liu, Gang Niu, Mingyuan Zhou, Masashi Sugiyama",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://arxiv.org/abs/2102.04002"
          }
        ]
      },
      {
        "shortName": "AAAI",
        "name": "AAAI Conference on Artificial Intelligence (AAAI)",
        "date": "22 February–1 March 2022",
        "location": "Online",
        "publications": [
          {
            "title": "Hard to Forget: Poisoning Attacks on Certified Machine Unlearning",
            "authors": "Neil G. Marchant, Benjamin I. P. Rubinstein, Scott Alfeld",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v36i7.20736"
          },
          {
            "title": "Adaptive Poincaré Point to Set Distance for Few-Shot Classification",
            "authors": "Rongkai Ma, Pengfei Fang, Tom Drummond, Mehrtash Harandi",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v36i2.20087"
          },
          {
            "title": "NAREOR: The Narrative Reordering Problem",
            "authors": "Varun Gangal, Steven Y. Feng, Malihe Alikhani, Teruko Mitamura, Eduard Hovy",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v36i10.21309"
          },
          {
            "title": "Retrieve, Caption, Generate: Visual Grounding for Enhancing Commonsense in Text Generation Models",
            "authors": "Steven Y. Feng, Kevin Lu, Zhuofu Tao, Malihe Alikhani, Teruko Mitamura, Eduard Hovy, Varun Gangal",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v36i10.21306"
          }
        ]
      }
    ]
  },
  {
    "year": 2021,
    "groups": [
      {
        "shortName": "NeurIPS",
        "name": "Conference on Neural Information Processing Systems (NeurIPS)",
        "date": "6–14 December 2021",
        "location": "Online",
        "publications": [
          {
            "title": "Exploring Architectural Ingredients of Adversarially Robust Deep Neural Networks",
            "authors": "Hanxun Huang, Yisen Wang, Sarah Erfani, Quanquan Gu, James Bailey, Xingjun Ma",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2021/hash/2bd7f907b7f5b6bbd91822c0c7b835f6-Abstract.html"
          },
          {
            "title": "Alpha-IoU: A Family of Power Intersection over Union Losses for Bounding Box Regression",
            "authors": "Jiabo He, Sarah Erfani, Xingjun Ma, James Bailey, Ying Chi, Xian-Sheng Hua",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://arxiv.org/abs/2110.13675v2"
          },
          {
            "title": "TRS: Transferability Reduced Ensemble via Promoting Gradient Diversity and Model Smoothness",
            "authors": "Zhuolin Yang, Linyi Li, Xiaojun Xu, Shiliang Zuo, Qian Chen, Benjamin Rubinstein, Pan Zhou, Ce Zhang, Bo Li",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2021/hash/937936029af671cf479fa893db91cbdd-Abstract.html"
          },
          {
            "title": "Meta Two-Sample Testing: Learning Kernels for Testing with Limited Data",
            "authors": "Feng Liu, Wenkai Xu, Jie Lu, Danica J. Sutherland",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2021/hash/2e6d9c6052e99fcdfa61d9b9da273ca2-Abstract.html"
          },
          {
            "title": "Probabilistic margins for instance reweighting in adversarial training",
            "authors": "Qizhou Wang, Feng Liu, Bo Han, Tongliang Liu, Chen Gong, Gang Niu, Mingyuan Zhou, Masashi Sugiyama",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://arxiv.org/pdf/2106.07904"
          },
          {
            "title": "TOHAN: A One-step Approach towards Few-shot Hypothesis Adaptation",
            "authors": "Haoang Chi, Feng Liu, Wenjing Yang, Long Lan, Tongliang Liu, Bo Han, William Cheung, James T. Kwok",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2021/hash/af5d5ef24881f3c3049a7b9bfe74d58b-Abstract.html"
          },
          {
            "title": "Fair Sparse Regression with Clustering: An Invex Relaxation for a Combinatorial Problem",
            "authors": "Adarsh Barik, Jean Honorio",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2021/hash/c39b9a47811f1eaf3244a63ae8c22734-Abstract.html"
          },
          {
            "title": "Inverse Reinforcement Learning in a Continuous State Space with Formal Guarantees",
            "authors": "Gregory Dexter, Kevin Bello, Jean Honorio",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2021/hash/384babc3e7faa44cf1ca671b74499c3b-Abstract.html"
          }
        ]
      },
      {
        "shortName": "EMNLP",
        "name": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
        "date": "7–11 November 2021",
        "location": "Punta Cana, Dominican Republic",
        "publications": [
          {
            "title": "Mitigating Data Poisoning in Text Classification with Differential Privacy",
            "authors": "Chang Xu, Jun Wang, Francisco Guzmán, Benjamin Rubinstein, Trevor Cohn",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2021",
            "url": "https://doi.org/10.18653/v1/2021.findings-emnlp.369"
          },
          {
            "title": "Knowledge-Enhanced Evidence Retrieval for Counterargument Generation",
            "authors": "Yohan Jo, Haneul Yoo, JinYeong Bak, Alice Oh, Chris Reed, Eduard Hovy",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2021",
            "url": "https://doi.org/10.18653/v1/2021.findings-emnlp.264"
          }
        ]
      },
      {
        "shortName": "KDD",
        "name": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
        "date": "14–18 August 2021",
        "location": "Online · Singapore host",
        "publications": [
          {
            "title": "Needle in a Haystack: Label-Efficient Evaluation under Extreme Class Imbalance",
            "authors": "Neil G. Marchant, Benjamin I. P. Rubinstein",
            "venue": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD)",
            "url": "https://doi.org/10.1145/3447548.3467435"
          }
        ]
      },
      {
        "shortName": "ACL",
        "name": "Annual Meeting of the Association for Computational Linguistics (ACL)",
        "date": "1–6 August 2021",
        "location": "Online · Bangkok host",
        "publications": [
          {
            "title": "As Easy as 1, 2, 3: Behavioural Testing of NMT Systems for Numerical Translation",
            "authors": "Jun Wang, Chang Xu, Francisco Guzmán, Ahmed El-Kishky, Benjamin Rubinstein, Trevor Cohn",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2021",
            "url": "https://aclanthology.org/2021.findings-acl.415/"
          },
          {
            "title": "Putting words into the system's mouth: A targeted attack on neural machine translation using monolingual data poisoning",
            "authors": "Jun Wang, Chang Xu, Francisco Guzmán, Ahmed El-Kishky, Yuqing Tang, Benjamin Rubinstein, Trevor Cohn",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2021",
            "url": "https://aclanthology.org/2021.findings-acl.210/"
          },
          {
            "title": "Improving automated evaluation of open domain dialog via diverse reference augmentation",
            "authors": "Varun Gangal, Harsh Jhamtani, Eduard Hovy, Taylor Berg-Kirkpatrick",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2021",
            "url": "https://aclanthology.org/2021.findings-acl.357/"
          },
          {
            "title": "A survey of data augmentation approaches for NLP",
            "authors": "Steven Y. Feng, Varun Gangal, Jason Wei, Sarath Chandar, Soroush Vosoughi, Teruko Mitamura, Eduard Hovy",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2021",
            "url": "https://aclanthology.org/2021.findings-acl.84/"
          },
          {
            "title": "Could you give me a hint? generating inference graphs for defeasible reasoning",
            "authors": "Aman Madaan, Dheeraj Rajagopal, Niket Tandon, Yiming Yang, Eduard Hovy",
            "venue": "Findings of the Association for Computational Linguistics: ACL 2021",
            "url": "https://arxiv.org/abs/2105.05418"
          }
        ]
      },
      {
        "shortName": "ICML",
        "name": "International Conference on Machine Learning (ICML)",
        "date": "18–24 July 2021",
        "location": "Online",
        "publications": [
          {
            "title": "Maximum Mean Discrepancy Test Is Aware of Adversarial Attacks",
            "authors": "Ruize Gao, Feng Liu, Jingfeng Zhang, Bo Han, Tongliang Liu, Gang Niu, Masashi Sugiyama",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v139/gao21b/gao21b.pdf"
          },
          {
            "title": "Learning Bounds for Open-Set Learning",
            "authors": "Zhen Fang, Jie Lu, Anjin Liu, Feng Liu, Guangquan Zhang, in that exact order",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v139/fang21c/fang21c.pdf"
          },
          {
            "title": "A Lower Bound for the Sample Complexity of Inverse Reinforcement Learning",
            "authors": "Abi Komanduru, Jean Honorio",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v139/komanduru21a.html"
          },
          {
            "title": "Meta Learning for Support Recovery in High-dimensional Precision Matrix Estimation",
            "authors": "Qian Zhang, Yilin Zheng, Jean Honorio",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v139/zhang21aa.html"
          }
        ]
      },
      {
        "shortName": "CVPR",
        "name": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
        "date": "19–25 June 2021",
        "location": "Online",
        "publications": [
          {
            "title": "Picasso: A CUDA-based Library for Deep Learning over 3D Meshes",
            "authors": "Huan Lei, Naveed Akhtar, Ajmal Mian",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr46437.2021.01364"
          },
          {
            "title": "CAMERAS: Enhanced Resolution And Sanity preserving Class Activation Mapping for image saliency",
            "authors": "Mohammad A. A. K. Jalwana, Naveed Akhtar, Mohammed Bennamoun, Ajmal Mian",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr46437.2021.01606"
          }
        ]
      },
      {
        "shortName": "ICLR",
        "name": "International Conference on Learning Representations (ICLR)",
        "date": "3–7 May 2021",
        "location": "Online",
        "publications": [
          {
            "title": "Unlearnable Examples: Making Personal Data Unexploitable",
            "authors": "Hanxun Huang, Xingjun Ma, Sarah Monazam Erfani, James Bailey, Yisen Wang",
            "venue": "International Conference on Learning Representations (ICLR)",
            "url": "https://dblp.org/rec/conf/iclr/HuangME0021.html"
          }
        ]
      },
      {
        "shortName": "WWW",
        "name": "ACM Web Conference (WWW)",
        "date": "19–23 April 2021",
        "location": "Online · Ljubljana host",
        "publications": [
          {
            "title": "A Targeted Attack on Black-Box Neural Machine Translation with Parallel Data Poisoning",
            "authors": "Chang Xu, Jun Wang, Yuqing Tang, Francisco Guzmán, Benjamin I. P. Rubinstein, Trevor Cohn",
            "venue": "ACM Web Conference (WWW)",
            "url": "https://doi.org/10.1145/3442381.3450034"
          }
        ]
      },
      {
        "shortName": "AAAI",
        "name": "AAAI Conference on Artificial Intelligence (AAAI)",
        "date": "2–9 February 2021",
        "location": "Online",
        "publications": [
          {
            "title": "Improving Interpretability of CNN Models Using Non-Negative Concept Activation Vectors",
            "authors": "Ruihan Zhang, Prashan Madumal, Tim Miller, Krista A. Ehinger, Benjamin I. P. Rubinstein",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://deepai.org/publication/improving-interpretability-of-cnn-models-using-non-negative-concept-activation-vectors"
          },
          {
            "title": "How Does the Combined Risk Affect the Performance of Unsupervised Domain Adaptation Approaches?",
            "authors": "Li Zhong, Zhen Fang, Feng Liu, Jie Lu, Bo Yuan, Guangquan Zhang",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v35i12.17322"
          },
          {
            "title": "Detecting Beneficial Feature Interactions for Recommender Systems",
            "authors": "Yixin Su, Rui Zhang, Sarah Erfani, Zhenghua Xu",
            "venue": "AAAI Conference on Artificial Intelligence (AAAI)",
            "url": "https://doi.org/10.1609/aaai.v35i5.16561"
          }
        ]
      }
    ]
  },
  {
    "year": 2020,
    "groups": [
      {
        "shortName": "NeurIPS",
        "name": "Conference on Neural Information Processing Systems (NeurIPS)",
        "date": "6–12 December 2020",
        "location": "Online",
        "publications": [
          {
            "title": "AdvFlow: Inconspicuous Black-box Adversarial Attacks using Normalizing Flows",
            "authors": "Hadi Mohaghegh Dolatabadi, Sarah Erfani, Christopher Leckie",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2020/hash/b6cf334c22c8f4ce8eb920bb7b512ed0-Abstract.html"
          },
          {
            "title": "Optimal visual search based on a model of target detectability in natural images",
            "authors": "Shima Rashidi, Krista A. Ehinger, Andrew Turpin, Lars Kulik",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2020/hash/691dcb1d65f31967a874d18383b9da75-Abstract.html"
          },
          {
            "title": "Hierarchical neural architecture search for deep stereo matching",
            "authors": "Xuelian Cheng, Yiran Zhong, Mehrtash Harandi, Yuchao Dai, Xiaojun Chang, Hongdong Li, Tom Drummond, Zongyuan Ge",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2020/hash/fc146be0b230d7e0a92e66a6114b840d-Abstract.html"
          },
          {
            "title": "Unsupervised data augmentation for consistency training",
            "authors": "Qizhe Xie, Zihang Dai, Eduard Hovy, Minh-Thang Luong, Quoc V. Le",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2020/hash/44feb0096faa8326192570788b38c1d1-Abstract.html"
          },
          {
            "title": "Fairness constraints can help exact inference in structured prediction",
            "authors": "Kevin Bello, Jean Honorio",
            "venue": "Conference on Neural Information Processing Systems (NeurIPS)",
            "url": "https://proceedings.neurips.cc/paper/2020/hash/8248a99e81e752cb9b41da3fc43fbe7f-Abstract.html"
          }
        ]
      },
      {
        "shortName": "EMNLP",
        "name": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
        "date": "16–20 November 2020",
        "location": "Online",
        "publications": [
          {
            "title": "GraphDialog: Integrating Graph Knowledge into End-to-End Task-Oriented Dialogue Systems",
            "authors": "Shiquan Yang, Rui Zhang, Sarah Erfani",
            "venue": "Conference on Empirical Methods in Natural Language Processing (EMNLP)",
            "url": "https://doi.org/10.18653/v1/2020.emnlp-main.147"
          },
          {
            "title": "An Empirical Exploration of Local Ordering Pre-training for Structured Prediction",
            "authors": "Zhisong Zhang, Xiang Kong, Lori Levin, Eduard Hovy",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2020",
            "url": "https://doi.org/10.18653/v1/2020.findings-emnlp.160"
          },
          {
            "title": "Event-Related Bias Removal for Real-time Disaster Events",
            "authors": "Salvador Medina Maza, Evangelia Spiliopoulou, Eduard Hovy, Alexander Hauptmann",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2020",
            "url": "https://doi.org/10.18653/v1/2020.findings-emnlp.344"
          },
          {
            "title": "What-if I ask you to explain: Explaining the effects of perturbations in procedural text",
            "authors": "Dheeraj Rajagopal, Niket Tandon, Peter Clark, Bhavana Dalvi, Eduard Hovy",
            "venue": "Findings of the Association for Computational Linguistics: EMNLP 2020",
            "url": "https://doi.org/10.18653/v1/2020.findings-emnlp.300"
          }
        ]
      },
      {
        "shortName": "ECCV",
        "name": "European Conference on Computer Vision (ECCV)",
        "date": "23–28 August 2020",
        "location": "Online · Glasgow host",
        "publications": [
          {
            "title": "Simultaneous Detection and Tracking with Motion Modelling for Multiple Object Tracking",
            "authors": "Shijie Sun, Naveed Akhtar, Xiangyu Song, Huansheng Song, Ajmal Mian, Mubarak Shah",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://doi.org/10.1007/978-3-030-58586-0_37"
          },
          {
            "title": "Reducing the Sim-to-Real Gap for Event Cameras",
            "authors": "Timo Stoffregen, Cedric Scheerlinck, Davide Scaramuzza, Tom Drummond, Nick Barnes, Lindsay Kleeman, Robert Mahony",
            "venue": "European Conference on Computer Vision (ECCV)",
            "url": "https://doi.org/10.1007/978-3-030-58583-9_32"
          }
        ]
      },
      {
        "shortName": "ICML",
        "name": "International Conference on Machine Learning (ICML)",
        "date": "12–18 July 2020",
        "location": "Online",
        "publications": [
          {
            "title": "Normalized Loss Functions for Deep Learning with Noisy Labels",
            "authors": "Xingjun Ma, Hanxun Huang, Yisen Wang, Simone Romano, Sarah M. Erfani, James Bailey",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://proceedings.mlr.press/v119/ma20c/ma20c.pdf"
          },
          {
            "title": "Learning Deep Kernels for Non-Parametric Two-Sample Tests",
            "authors": "Feng Liu, Wenkai Xu, Jie Lu, Guangquan Zhang, Arthur Gretton, Danica J. Sutherland",
            "venue": "International Conference on Machine Learning (ICML)",
            "url": "https://arxiv.org/pdf/2002.09116"
          }
        ]
      },
      {
        "shortName": "CVPR",
        "name": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
        "date": "14–19 June 2020",
        "location": "Online",
        "publications": [
          {
            "title": "SegGCN: Efficient 3D Point Cloud Segmentation With Fuzzy Spherical Kernel",
            "authors": "Huan Lei, Naveed Akhtar, Ajmal Mian",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr42600.2020.01163"
          },
          {
            "title": "Attack to Explain Deep Representation",
            "authors": "Mohammad A. A. K. Jalwana, Naveed Akhtar, Mohammed Bennamoun, Ajmal Mian",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr42600.2020.00956"
          },
          {
            "title": "Self-Training With Noisy Student Improves ImageNet Classification",
            "authors": "Qizhe Xie, Minh-Thang Luong, Eduard Hovy, Quoc V. Le",
            "venue": "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
            "url": "https://doi.org/10.1109/cvpr42600.2020.01070"
          }
        ]
      }
    ]
  }
]
