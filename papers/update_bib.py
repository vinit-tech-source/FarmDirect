with open(r'c:\Users\vinit\Desktop\FarmDirect\papers\research_paper.tex', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the thebibliography block and replace it
start = content.find(r'\section*{References}')
end = content.find(r'\end{document}')

if start == -1 or end == -1:
    print("ERROR: Could not find bibliography markers!")
else:
    new_bib = r"""\section*{References}
\begin{thebibliography}{99}

\bibitem{icar2020} Indian Council of Agricultural Research (ICAR), \textit{Report on Post-Harvest Losses and Waste in India}, Ministry of Agriculture, New Delhi, 2020.

\bibitem{enam2018} Pavithra, S., et al., ``Electronic National Agriculture Market (e-NAM): A Review of Performance and Challenges in India,'' \textit{Agricultural Economics Research Review}, vol. 31, pp. 201--210, 2018.

\bibitem{zhu2025} Zhu, X., Ren, L., Yang, M., et al., ``A Systematic Review of Deep Learning-Based Object Detection Methods for Crop Grading,'' \textit{CABI Agriculture and Bioscience}, vol. 6, no. 1, 2025.

\bibitem{fu2026} Fu, Y., and Sun, D.-W., ``Advancing Fruit Quality Monitoring with Artificial Intelligence-Augmented Non-Destructive Technologies,'' \textit{Food Engineering Reviews}, 2026.

\bibitem{abougharib2023} Abougharib, A., Awad, M., and Ndiaye, M., ``Remaining Shelf-Life Estimation of Fresh Fruits and Vegetables During Transportation,'' \textit{IEEE Access}, vol. 11, pp. 8845--8861, 2023.

\bibitem{duan2026} Duan, F., Meng, X., Wu, W., Zou, Y., and Zeng, X., ``Data-Driven Virtual Sensor Systems for Dynamic Temperature Monitoring Along Food Supply Chains,'' \textit{Journal of Stored Products Research}, vol. 115, p. 102844, 2026.

\bibitem{zhu2021} Zhu, S., Fu, H., and Li, Y., ``Optimization Research on Vehicle Routing for Fresh Agricultural Products Based on the Investment of Freshness-Keeping Cost,'' \textit{Sustainability}, vol. 13, no. 12, p. 6650, 2021.

\bibitem{redmon2016} Redmon, J., Divvala, S., Girshick, R., and Farhadi, A., ``You Only Look Once: Unified, Real-Time Object Detection,'' in \textit{Proc. IEEE CVPR}, Las Vegas, NV, USA, 2016.

\bibitem{howard2019} Howard, A., et al., ``Searching for MobileNetV3,'' in \textit{Proc. IEEE/CVF ICCV}, Seoul, Korea, 2019.

\bibitem{arrhenius1889} Arrhenius, S., ``On the Reaction Velocity of the Inversion of Cane Sugar by Acids,'' \textit{Zeitschrift f\"{u}r physikalische Chemie}, vol. 4, pp. 226--248, 1889.

\bibitem{samant2026} Samant, R., Deshpande, N., Gedam, M., Varma, S., Moholkar, K., Jeure, A., and Pathak, A., ``Freshness to Forecast: Smart Pricing and Quality Detection of Products via YOLOv8 and AI Regression,'' \textit{International Journal of Computing}, vol. 25, no. 2, pp. 343--354, 2026.

\bibitem{esfandiari2025} Esfandiari Fard, S., Ghosh, T., and Sazonov, E., ``Multi-Task NoisyViT for Enhanced Fruit and Vegetable Freshness Detection and Type Classification,'' \textit{Sensors}, vol. 25, no. 19, p. 5955, 2025.

\bibitem{zhang2025} Zhang, N., An, Q., Zhang, S., and Ma, H., ``Price Prediction for Fresh Agricultural Products Based on a Boosting Ensemble Algorithm,'' \textit{Mathematics}, vol. 13, no. 1, p. 71, 2025.

\bibitem{rashvand2025} Rashvand, M., Ren, Y., Sun, D.-W., Senge, J., Krupitzer, C., Fadiji, T., Shenfield, A., Watson, N. J., and Zhang, H., ``Artificial Intelligence for Prediction of Shelf-Life of Various Food Products: Recent Advances and Ongoing Challenges,'' \textit{Journal of Food Engineering}, 2025.

\bibitem{nawaz2025} Nawaz, U., Zaheer, M. Z., Khan, U., Khan, F. S., Cholakkal, H., Khan, S., and Anwer, R. M., ``AI in Agriculture: A Survey of Deep Learning Techniques for Crops, Fisheries and Livestock,'' \textit{arXiv}, arXiv:2501.05920, 2025.

\bibitem{vyas2025} Vyas, R., Kesharwani, V., Rohra, C., and Sundrani, R., ``AI-Driven Platform for Direct Market Access for Farmers,'' \textit{International Journal of Computer Science and Engineering}, 2025.

\bibitem{senthilkumar2025} Senthil Kumar, V., Ranjani, K., Rasigapriya, S., and Subash, V., ``FarmKart---E-Farm Connect: A Smart Agriculture Marketplace with Real-Time Delivery Tracking and Multi-Role System Architecture,'' \textit{International Journal of Advanced Research in Science, Communication and Technology}, 2025.

\bibitem{yemul2026} Yemul, V. V., Jori, S. D., Pawar, V. R., Dhumal, S. D., and Patil, A. S., ``Crop2Cart: A Location-Based Direct Farmer-to-Consumer Marketplace,'' \textit{International Journal of Advanced Research in Science, Communication and Technology}, vol. 6, no. 2, pp. 355--362, Apr. 2026.

\bibitem{soy2024} Soy, A., and Salwadkar, M., ``Digital Agriculture for Food Security: AI-Driven Decision Support for Smallholder Farmers,'' \textit{National Journal of Food Security and Nutritional Innovation}, vol. 2, no. 1, pp. 64--72, 2024.

\bibitem{dma2025} ``A Mobile Application for Direct Market Access (DMA): Eliminating Middlemen and Promoting Fair Trading in Agriculture,'' \textit{International Open Access Research Journal}, 2025.

\bibitem{marketeff2023} Suresh, A., and Reddy, B. K., ``Fruit and Vegetable Marketing and its Efficiency in India,'' \textit{Indian Journal of Agricultural Economics}, vol. 78, no. 3, 2023.

\bibitem{arima2024} Sri Venkata Vaishnavi, M., Someswara Rao, C., and Nithyashri, J., ``Smart Agro Connect Using ARIMA Model for Agricultural Market Forecasting,'' \textit{SRM Institute of Science and Technology Technical Report}, 2024.

\bibitem{swarm2024} Li, Y., Wang, H., and Chen, R., ``Fresh Produce Supply Chain Network Design and Management Using Swarm Intelligence Optimization,'' \textit{Computers and Electronics in Agriculture}, vol. 218, 2024.

\bibitem{chen2019} Chen, J., Gui, P., Ding, T., Na, S., and Zhou, Y., ``Optimization of Transportation Routing Problem for Fresh Food by Improved Ant Colony Algorithm Based on Tabu Search,'' \textit{Sustainability}, vol. 11, no. 23, p. 6584, 2019.

\bibitem{digitalfin2023} Krishnan, P., and Srinivasan, R., ``Digital Marketplace and FinTech to Support Agriculture: A Framework for Inclusive Rural Finance,'' \textit{Journal of Agricultural Finance}, vol. 9, no. 1, 2023.

\end{thebibliography}

\end{document}"""

    new_content = content[:start] + new_bib
    with open(r'c:\Users\vinit\Desktop\FarmDirect\papers\research_paper.tex', 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f"SUCCESS: Bibliography replaced! Total references: 25")
