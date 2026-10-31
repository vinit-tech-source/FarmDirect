import os
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable, Image
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_decorations(self, page_count):
        self.saveState()
        # Suppress running header and footer on Page 1 (Cover Page)
        if self._pageNumber > 1:
            # Running Header in pure monochrome / black
            self.setFont("Times-Roman", 8.5)
            self.setFillColor(colors.HexColor("#000000"))
            self.drawString(44, 842 - 28, "JSPM's RSCOE, Pune | Department of Computer Engineering")
            self.drawRightString(595 - 44, 842 - 28, "Literature Review Report: AgriConnect")
            self.setStrokeColor(colors.HexColor("#000000"))
            self.setLineWidth(0.6)
            self.line(44, 842 - 32, 595 - 44, 842 - 32)

            # Running Footer
            self.line(44, 36, 595 - 44, 36)
            self.drawString(44, 24, "Department of Computer Engineering | Literature Review Report")
            page_text = f"Page {self._pageNumber} of {page_count}"
            self.drawRightString(595 - 44, 24, page_text)
        self.restoreState()

def generate_pdf(filename="SY_Sem1_Literature_Review.pdf"):
    pdf_path = os.path.join(r"C:\Users\vinit\Desktop\FarmDirect", filename)
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=A4, # 595.27 x 841.89 points
        leftMargin=44,
        rightMargin=44,
        topMargin=36,
        bottomMargin=44
    )

    styles = getSampleStyleSheet()

    # Pure monochrome / black styling
    body_style = ParagraphStyle(
        'Body',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=9.5,
        leading=13.2,
        textColor=colors.HexColor("#000000"),
        alignment=4, # Justified
        spaceAfter=4
    )

    bullet_style = ParagraphStyle(
        'Bullet',
        parent=body_style,
        leftIndent=12,
        firstLineIndent=-10,
        spaceAfter=3
    )

    h1_style = ParagraphStyle(
        'Heading1',
        parent=styles['Heading1'],
        fontName='Times-Bold',
        fontSize=11,
        leading=14.5,
        textColor=colors.HexColor("#000000"),
        spaceBefore=5.5,
        spaceAfter=2.5,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2',
        parent=styles['Heading2'],
        fontName='Times-Bold',
        fontSize=9.8,
        leading=13,
        textColor=colors.HexColor("#000000"),
        spaceBefore=4,
        spaceAfter=2,
        keepWithNext=True
    )

    table_header = ParagraphStyle(
        'TH',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=8.5,
        leading=11,
        textColor=colors.white,
        alignment=1 # Center
    )

    table_cell = ParagraphStyle(
        'TC',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=8,
        leading=10.5,
        textColor=colors.HexColor("#000000")
    )

    table_cell_center = ParagraphStyle(
        'TCC',
        parent=table_cell,
        alignment=1
    )

    ref_style = ParagraphStyle(
        'Ref',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=7.8,
        leading=10.6,
        textColor=colors.HexColor("#000000"),
        leftIndent=15,
        firstLineIndent=-15,
        spaceAfter=3
    )

    story = []

    # ==========================================
    # PAGE 1: EXCLUSIVE COVER PAGE
    # ==========================================
    header_img_path = r"C:\Users\vinit\Desktop\FarmDirect\college_header.png"
    if os.path.exists(header_img_path):
        banner_w = 507
        banner_h = banner_w / (987.0 / 217.0)
        story.append(Image(header_img_path, width=banner_w, height=banner_h))
        story.append(Spacer(1, 10))
        story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor("#000000"), spaceBefore=2, spaceAfter=14))

    story.append(Spacer(1, 10))
    story.append(Paragraph("<font size=16 color='#000000'><b>LITERATURE REVIEW REPORT</b></font>", ParagraphStyle('CoverDocTitle', alignment=1, fontName='Times-Bold', leading=20)))
    story.append(Spacer(1, 4))
    story.append(Paragraph("<font size=11 color='#000000'><b>Course: Engineering Design and Innovation (EDI)</b></font>", ParagraphStyle('CoverCourse', alignment=1, fontName='Times-Roman', leading=15)))
    story.append(Spacer(1, 18))

    story.append(Paragraph("<font size=10 color='#000000'><b>PROJECT TITLE</b></font>", ParagraphStyle('CoverLabel', alignment=1, fontName='Times-Bold', leading=14)))
    story.append(Spacer(1, 6))
    story.append(Paragraph(
        "<font size=13 color='#000000'><b>“AgriConnect: A Direct Farm-to-Wholesaler Agricultural Platform with Quality Assessment and Spoilage-Aware Distribution”</b></font>",
        ParagraphStyle('CoverProjTitle', alignment=1, fontName='Times-Bold', leading=18)
    ))
    story.append(Spacer(1, 20))
    story.append(HRFlowable(width="85%", thickness=0.8, color=colors.HexColor("#000000"), spaceBefore=2, spaceAfter=16))

    # Academic Session & Department Block (SY SEM I written exactly once here)
    meta_info_data = [
        [Paragraph("<b>Class / Term:</b>", table_cell), Paragraph("<b>SY SEM I</b>", table_cell), Paragraph("<b>Academic Year:</b>", table_cell), Paragraph("2025-26", table_cell)],
        [Paragraph("<b>Department:</b>", table_cell), Paragraph("Department of Computer Engineering", table_cell), Paragraph("<b>Institute:</b>", table_cell), Paragraph("JSPM's RSCOE, Tathwade, Pune", table_cell)]
    ]
    meta_info_table = Table(meta_info_data, colWidths=[90, 163, 90, 164])
    meta_info_table.setStyle(TableStyle([
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#000000")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 4.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4.5),
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f8fafc"))
    ]))
    story.append(meta_info_table)
    story.append(Spacer(1, 16))

    # Student Details Table - No signature column, listed one by one down
    story.append(Paragraph("<b>Submitted By (Student Team):</b>", ParagraphStyle('SubHeading', fontName='Times-Bold', fontSize=10, leading=14, spaceAfter=4)))
    student_data = [
        [Paragraph("<b>Sr. No.</b>", table_header), Paragraph("<b>PRN No.</b>", table_header), Paragraph("<b>Student Name</b>", table_header)],
        [Paragraph("1", table_cell_center), Paragraph("<b>RBT24CS178</b>", table_cell_center), Paragraph("Vinit Shinde", table_cell)],
        [Paragraph("2", table_cell_center), Paragraph("<b>RBT24CS171</b>", table_cell_center), Paragraph("Vishwaraj Jadhav", table_cell)],
        [Paragraph("3", table_cell_center), Paragraph("<b>RBT24CS165</b>", table_cell_center), Paragraph("Yash Salunke", table_cell)],
        [Paragraph("4", table_cell_center), Paragraph("<b>RBT24CS176</b>", table_cell_center), Paragraph("Priyanshu Shinde", table_cell)]
    ]
    student_table = Table(student_data, colWidths=[55, 170, 282])
    student_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#000000")),
        ('GRID', (0,0), (-1,-1), 0.6, colors.HexColor("#000000")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(student_table)
    story.append(Spacer(1, 20))

    # Project Guide Table - No "Head of Department", only Project Guide and Project Co-Guide
    guide_data = [
        [Paragraph("<b>Project Guide</b>", table_header), Paragraph("<b>Project Co-Guide</b>", table_header)],
        [
            Paragraph("<b>Dr. Seema Kedar</b><br/>Department of Computer Engineering<br/>JSPM's RSCOE, Pune", table_cell),
            Paragraph("<b>Prof. Ashwini U. Bhosale</b><br/>Department of Computer Engineering<br/>JSPM's RSCOE, Pune", table_cell)
        ]
    ]
    guide_table = Table(guide_data, colWidths=[253, 254])
    guide_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#000000")),
        ('GRID', (0,0), (-1,-1), 0.6, colors.HexColor("#000000")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(guide_table)

    # Page 1 completes here (Exclusive Cover Page)
    story.append(PageBreak())

    # ==========================================
    # PAGE 2: INTRODUCTION, PROBLEM CONTEXT & METHODOLOGY (BALANCED & FULL)
    # ==========================================
    story.append(Paragraph("1. Introduction & Agrarian Background", h1_style))
    story.append(Paragraph(
        "Agriculture constitutes the foundational backbone of India's socioeconomic architecture, providing livelihood to over 40% of the active national population and contributing nearly 17% to 18% of the Gross Domestic Product (GDP). Within this vast agrarian ecosystem, smallholder and marginal farmers—categorized as those cultivating fragmented land parcels of less than two hectares—comprise approximately 86% of all agricultural producers in the country. Despite their critical responsibility in fulfilling national food security requirements, smallholders remain economically marginalized, experiencing systemic market imbalances, restricted direct-market access, and severe dependency on physical intermediary networks.",
        body_style
    ))
    story.append(Paragraph(
        "Under the prevailing Agricultural Produce Market Committee (APMC) mandi structure governing prominent wholesale centers across Maharashtra (including Nashik, Pune, Satara, and Ahmednagar), commodity trading is dominated by commission agents, historically referred to as <i>Adatiyas</i>. These intermediaries extract brokerage commissions varying between 6% and 12% of gross agricultural produce value. Because smallholders lack direct market connectivity to city wholesale centers, they are subjected to unchecked price deduction mechanisms, uncalibrated visual discounting, and delayed payment cycles, heavily depressing net farm-gate profit margins.",
        body_style
    ))

    story.append(Paragraph("2. Post-Harvest Supply Chain Vulnerabilities & Degradation", h1_style))
    story.append(Paragraph(
        "Alongside financial broker extraction, the agricultural value chain is crippled by severe post-harvest commodity spoilage during rural-to-urban transit. Ground-level assessments by the Indian Council of Agricultural Research (ICAR) document post-harvest quantitative losses of approximately 15.9% in fresh fruits and 6.8% in vegetables under standard handling conditions. In un-refrigerated rural transportation networks, losses for highly perishable Category C horticultural crops (e.g., tomatoes, green chillies, spinach, and leafy greens) regularly surge to between 25% and 35% before reaching terminal wholesale markets such as the Vashi APMC in Navi Mumbai.",
        body_style
    ))
    story.append(Paragraph(
        "This rapid produce degradation is driven by two persistent technological deficits:<br/>"
        "• <b>Absence of Objective Farm-Gate Assay:</b> Cultivators possess no standardized, machine-verifiable proof of crop quality at harvest time. Quality grading at mandi gates is conducted purely through subjective spot inspection by buyers and agents, routinely downgrading premium harvests to lower commercial pricing tiers.<br/>"
        "• <b>Static, Spoilage-Blind Logistics Matching:</b> Commercial transit vehicles are dispatched based solely on localized physical proximity or driver availability, without evaluating whether the remaining biological freshness window exceeds highway transit durations under fluctuating thermal conditions.",
        body_style
    ))

    story.append(Paragraph("3. Motivation and Need for Technological Reform", h1_style))
    story.append(Paragraph(
        "The pressing need for a decentralized, technology-driven solution stems from the compounded vulnerabilities smallholders endure. Having already incurred substantial out-of-pocket expenses to transport perishable harvests via hired tractors or open-bed light commercial vehicles to district mandis, farmers cannot afford the prohibitive return freight costs if prices are depressed. Consequently, growers are coerced into distress sales at arbitrary spot prices dictated by intermediaries. Engineering an integrated platform combining objective edge computer vision grading, spoilage-aware distance matching, and equitable freight sharing is therefore critical to transforming agricultural value chains into fair, transparent commercial ecosystems.",
        body_style
    ))

    story.append(Paragraph("4. Objectives and Scope of the Literature Survey", h1_style))
    story.append(Paragraph(
        "The primary objective of this literature survey is to critically evaluate existing state-of-the-art research across digital agricultural marketplaces, non-destructive optical grading, perishable shelf-life kinetics, and logistics optimization. By identifying fundamental technical and operational gaps in existing literature, this study establishes the academic foundation and engineering specifications necessary to formulate the <b>AgriConnect</b> framework.",
        body_style
    ))
    story.append(Paragraph(
        "<b>Survey Methodology:</b> The survey synthesizes peer-reviewed contributions from IEEE Access, Elsevier, Springer, MDPI journals, and national agricultural engineering reports. Literature was systematically categorized into five distinct functional domains: (i) Direct trade portals, (ii) Computer vision inspection, (iii) Spoilage kinetics modeling, (iv) Geospatial routing optimization, and (v) Agricultural financial settlement models.",
        body_style
    ))

    # Page 2 completes here
    story.append(PageBreak())

    # ==========================================
    # PAGE 3: THEMATIC LITERATURE SURVEY (PART 1 - DENSE & DETAILED)
    # ==========================================
    story.append(Paragraph("5. Thematic Literature Survey", h1_style))
    story.append(Paragraph(
        "A rigorous, structured review was executed across the five defined technological pillars to determine how existing systems address direct market access, automated inspection, and perishable logistics execution.",
        body_style
    ))

    story.append(Paragraph("5.1 Direct Farm-to-Market Digital Platforms and Trade Portals", h2_style))
    story.append(Paragraph(
        "A significant body of contemporary research explores mobile and web architectures designed to eliminate middleman cartels by enabling direct commerce between agricultural producers and commercial buyers:<br/>"
        "• <b>Pavithra et al. [1]</b> presented a comprehensive empirical evaluation of the Government of India's Electronic National Agriculture Market (e-NAM). While e-NAM successfully introduced online tendering across numerous regulated mandis, the authors documented persistent adoption bottlenecks among smallholder cultivators. The mandatory requirement for farmers to physically transport produce to mandi gates for manual laboratory assaying before digital listing preserves severe transport costs and geographical exclusion, preventing decentralized farm-gate trade.<br/>"
        "• <b>Senthil Kumar et al. [2]</b> developed <i>FarmKart</i>, a multi-stakeholder e-commerce marketplace featuring dedicated portals for farmers, consumers, and transport coordinators. The study confirmed that direct transactional links could enhance net farmer realizations by 40% to 60%. However, crop quality grading within the platform remained entirely dependent on self-declared seller descriptions without automated machine verification, exposing wholesale buyers to quality inconsistency and dispute risks.<br/>"
        "• <b>Yemul et al. [3]</b> investigated location-based discovery architectures in <i>Crop2Cart</i>, demonstrating that spatial proximity filtering minimizes distribution legs in urban-fringe agricultural markets. Nevertheless, the system omitted dynamic valuation algorithms and offered no mechanism to model shelf-life degradation over regional transit hauls.<br/>"
        "• <b>Kadam et al. [4]</b> engineered <i>Farm Connect / Agri Bid</i>, employing consortium blockchain smart contracts to automate trust-free financial settlements between growers and buyers. While smart contracts effectively resolved transactional payment defaults, the platform operated without pre-dispatch quality verification or transit spoilage consideration.<br/>"
        "• <b>Chauhan et al. [5]</b> evaluated direct mobile marketing applications, identifying that mobile-first multilingual user interfaces are crucial for rural adoption, but emphasizing that direct market platforms remain vulnerable to high product return rates unless integrated with objective quality assessment.",
        body_style
    ))

    story.append(Paragraph("5.2 Computer Vision and Optical Quality Assessment", h2_style))
    story.append(Paragraph(
        "The automation of agricultural crop inspection using non-destructive optical sensing has advanced considerably, replacing subjective visual grading with standardized computer vision models:<br/>"
        "• <b>Zhu et al. [6]</b> performed a systematic review benchmarking deep learning object detection algorithms (Faster R-CNN, SSD, and YOLO architectures) across agricultural sorting applications. The authors demonstrated that single-stage YOLO detectors, specifically YOLOv8, deliver superior mean Average Precision (mAP) while maintaining ultra-low inference latency, establishing YOLOv8 as the premier neural architecture for deployment on constrained edge mobile devices.<br/>"
        "• <b>Fu & Sun [7]</b> analyzed non-destructive optical sensing technologies, comparing near-infrared (NIR) spectroscopy, hyperspectral imaging, and standard digital RGB imaging. While NIR spectroscopy achieved high internal sugar and acidity accuracy (>95%), its prohibitive hardware cost renders it inaccessible for smallholder deployment. Conversely, digital RGB photography coupled with HSV color-space transformations provides an effective, low-cost proxy for external maturity and surface defect assessment.<br/>"
        "• <b>Howard et al. [8]</b> introduced MobileNetV3, utilizing hardware-aware neural architecture search and depthwise separable convolutions to enable efficient feature extraction and localized defect detection on resource-constrained embedded and mobile processors.<br/>"
        "• <b>Samant et al. [9]</b> proposed <i>Freshness to Forecast</i>, pairing YOLOv8 bounding-box detection with regression pricing algorithms. While successfully linking visual quality to price, the study did not extend quality scores to compute dynamic transit limits or perishability-aware logistics routing.<br/>"
        "• <b>Esfandiari Fard et al. [10]</b> evaluated multi-task vision transformers (NoisyViT) for joint crop classification and quality assessment, finding high classification robustness in industrial pack-house conditions, but noting high computational requirements unsuitable for direct field use on rural smartphones.",
        body_style
    ))

    # Page 3 completes here
    story.append(PageBreak())

    # ==========================================
    # PAGE 4: THEMATIC LITERATURE SURVEY (PART 2 - DENSE & BALANCED)
    # ==========================================
    story.append(Paragraph("5.3 Shelf-Life Modeling & Biological Spoilage Kinetics", h2_style))
    story.append(Paragraph(
        "The biological degradation of harvested crops is an ongoing metabolic process dictated by respiration rates, atmospheric temperature, and mechanical surface damage:<br/>"
        "• <b>Abougharib et al. [11]</b> investigated dynamic remaining shelf-life estimation for fresh fruits and vegetables during vehicular transport. Their experimental findings demonstrated that post-harvest deterioration follows exponential kinetic decay curves governed by ambient thermal exposure. The authors verified that static First-In-First-Out (FIFO) dispatch models severely miscalculate actual perishable degradation, leading to extensive commercial rejections at wholesale terminal points.<br/>"
        "• <b>Duan et al. [12]</b> developed a data-driven virtual sensor framework for dynamic temperature and spoilage monitoring in agricultural supply chains. The study confirmed that software-based virtual estimation utilizing route travel time and regional climatic feeds can reliably approximate internal cargo quality degradation, offering a cost-effective alternative to deploying expensive physical IoT sensor telemetry across every rural transport vehicle.<br/>"
        "• <b>Rashvand et al. [13]</b> conducted a comprehensive review of artificial intelligence applications in food shelf-life prediction, identifying that kinetic deterioration models combining initial physical damage levels with thermal exposure ratios provide accurate estimations across perishable produce categories.<br/>"
        "• <b>Kitinoja & Kader [14]</b> analyzed post-harvest loss measurement methodologies in developing economies, emphasizing that uncalibrated pre-transport sorting directly accelerates in-transit ethylene production and spoilage propagation.",
        body_style
    ))

    story.append(Paragraph("5.4 Geospatial Routing & Agricultural Logistics Optimization", h2_style))
    story.append(Paragraph(
        "Efficient physical transport coordination is essential to curtailing horticultural food waste across rural-to-urban transit corridors:<br/>"
        "• <b>Zhu et al. [15]</b> formulated a vehicle routing problem (VRP) specifically tailored for fresh agricultural products by integrating freshness preservation costs directly into the optimization objective function. Their mathematical simulations confirmed that enforcing penalty costs on routes with extended transit durations substantially reduced both transit decay and economic losses.<br/>"
        "• <b>Chen et al. [16]</b> addressed fresh food transportation routing using an improved Ant Colony Algorithm combined with Tabu Search, demonstrating significant gains in delivery punctuality and fresh quality retention. However, both works formulated routing purely as fleet-operator optimizations, entirely disconnected from farm-gate quality grading or buyer-seller negotiation platforms.<br/>"
        "• <b>Fahmy et al. [17]</b> applied swarm-intelligence optimization to fresh-produce distribution networks, proving that multi-echelon routing lowers transit emissions and cargo degradation, yet noting that real-time adoption requires direct integration with digital producer-wholesaler marketplaces.",
        body_style
    ))

    story.append(Paragraph("5.5 Financial Intermediation & Digital Settlement Models", h2_style))
    story.append(Paragraph(
        "Financial liquidity and transactional risk represent major barriers preventing smallholders from adopting direct trading channels:<br/>"
        "• <b>Krishnan & Srinivasan [18]</b> examined the role of financial technology in supporting smallholder agricultural platforms. Their findings highlighted that smallholders are unable to bear 100% upfront freight risk without guaranteed sale assurance. The authors argued that multi-party digital escrow mechanisms and structured freight-sharing protocols are fundamental prerequisites for building commercial trust between rural producers and urban wholesalers.<br/>"
        "• <b>Soy & Salwadkar [19]</b> evaluated AI-driven decision support systems for smallholder agriculture, observing that direct market tools must integrate automated transparent payment mechanisms to overcome the informal credit traps established by traditional commission agents.",
        body_style
    ))

    # Page 4 completes here
    story.append(PageBreak())

    # ==========================================
    # PAGE 5: COMPARATIVE ANALYSIS & RESEARCH GAPS (EXPANDED TO FULLY ELIMINATE EMPTY SPACE)
    # ==========================================
    story.append(Paragraph("6. Comparative Analysis of Surveyed Literature", h1_style))
    story.append(Paragraph(
        "To systematically evaluate the capabilities and limitations of existing systems, Table 1 benchmarks prominent platforms and published academic frameworks against six essential architectural parameters.",
        body_style
    ))

    comp_data = [
        [
            Paragraph("<b>Existing Platform / Literature</b>", table_header),
            Paragraph("<b>Direct Trade</b>", table_header),
            Paragraph("<b>Pre-Listing AI Grade</b>", table_header),
            Paragraph("<b>Dynamic Spoilage</b>", table_header),
            Paragraph("<b>Spoilage Routing</b>", table_header),
            Paragraph("<b>Shared Logistics Escrow</b>", table_header)
        ],
        [
            Paragraph("<b>e-NAM Portal</b><br/>(Pavithra et al. [1])", table_cell),
            Paragraph("Partial (Mandi)", table_cell_center),
            Paragraph("No (Manual Lab)", table_cell_center),
            Paragraph("No", table_cell_center),
            Paragraph("No", table_cell_center),
            Paragraph("No (Farmer Bears 100%)", table_cell_center)
        ],
        [
            Paragraph("<b>FarmKart</b><br/>(Senthil Kumar et al. [2])", table_cell),
            Paragraph("Yes", table_cell_center),
            Paragraph("No (Self-Declared)", table_cell_center),
            Paragraph("No", table_cell_center),
            Paragraph("No (GPS Only)", table_cell_center),
            Paragraph("No (Direct Buyer Pay)", table_cell_center)
        ],
        [
            Paragraph("<b>Crop2Cart</b><br/>(Yemul et al. [3])", table_cell),
            Paragraph("Yes", table_cell_center),
            Paragraph("No", table_cell_center),
            Paragraph("No", table_cell_center),
            Paragraph("No", table_cell_center),
            Paragraph("No", table_cell_center)
        ],
        [
            Paragraph("<b>Freshness to Forecast</b><br/>(Samant et al. [9])", table_cell),
            Paragraph("No", table_cell_center),
            Paragraph("Yes (YOLOv8)", table_cell_center),
            Paragraph("No", table_cell_center),
            Paragraph("No", table_cell_center),
            Paragraph("No", table_cell_center)
        ],
        [
            Paragraph("<b>Fresh Produce VRP</b><br/>(Zhu et al. [15])", table_cell),
            Paragraph("No", table_cell_center),
            Paragraph("No (Assumed)", table_cell_center),
            Paragraph("Yes", table_cell_center),
            Paragraph("Yes (Fleet Math)", table_cell_center),
            Paragraph("No", table_cell_center)
        ],
        [
            Paragraph("<b>AgriConnect (Proposed)</b>", table_cell),
            Paragraph("<b>Yes</b>", table_cell_center),
            Paragraph("<b>Yes (YOLOv8+HSV)</b>", table_cell_center),
            Paragraph("<b>Yes (Kinetics)</b>", table_cell_center),
            Paragraph("<b>Yes (D &lt; Dmax)</b>", table_cell_center),
            Paragraph("<b>Yes (50/50 Escrow)</b>", table_cell_center)
        ]
    ]
    comp_table = Table(comp_data, colWidths=[117, 72, 85, 75, 75, 83])
    comp_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#000000")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#000000")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('BACKGROUND', (0,-1), (-1,-1), colors.HexColor("#f1f5f9")),
    ]))
    story.append(comp_table)
    story.append(Spacer(1, 4))

    story.append(Paragraph("7. Critical Analysis of Identified Research Gaps", h1_style))
    story.append(Paragraph(
        "A rigorous synthesis of the reviewed literature revealed five fundamental research gaps that existing agricultural systems fail to address simultaneously:<br/>"
        "• <b>Research Gap 1: Absence of Farm-Gate Objective Quality Assay.</b> Existing agricultural marketplaces rely either on expensive, centralized physical assay laboratories located inside mandi yards or on unverified seller self-disclosures. There is an acute lack of accessible, mobile-first computer vision workflows that smallholders can operate directly in the field to obtain calibrated proof of crop grade prior to transport dispatch.<br/>"
        "• <b>Research Gap 2: Decoupled Quality Grading and Price Formulation.</b> Current price prediction tools generate macro-level price forecasts but cannot dynamically adjust the valuation of an individual crop batch based on its observed visual purity grade and localized mandi benchmarks.<br/>"
        "• <b>Research Gap 3: Spoilage-Blind Route Matching & Perishability Neglect.</b> Commercial logistics platforms optimize strictly for shortest driving distance or driver convenience, allowing long-distance orders to be accepted even when estimated transit durations exceed the perishable crop's physiological shelf life.<br/>"
        "• <b>Research Gap 4: Asymmetric Freight Liability & Rural Liquidity Deficit.</b> In conventional supply chains, smallholders carry 100% of transport failure risk upfront. Existing digital platforms have not integrated financial escrow mechanisms that share freight expenses equitably between buyers and sellers while advancing cash to independent local transporters.<br/>"
        "• <b>Research Gap 5: Opacity in Intermediary Brokerage and Price Realization.</b> Traditional mandi channels provide no transparent auditing mechanism, enabling commission agents to arbitrarily deduct fees and manipulate spot rates during seasonal oversupply.",
        body_style
    ))

    # Additional Section on Page 5 to fully eliminate bottom white space
    story.append(Paragraph("7.1 Synthesis of Technical Deficits Across Prior Literature", h2_style))
    story.append(Paragraph(
        "The fundamental shortcoming identified across all surveyed literature is operational fragmentation. Computer vision grading systems (e.g., Zhu et al. [6], Fu & Sun [7]) operate in technical isolation without downstream marketplace pricing or routing linkages. Conversely, agricultural e-marketplaces (e.g., Pavithra et al. [1], Senthil Kumar et al. [2]) facilitate transactional messaging but ignore post-harvest perishability decay curves. Finally, vehicle routing models (e.g., Zhu et al. [15], Chen et al. [16]) optimize transit graphs theoretically without direct buyer-seller integration. AgriConnect bridges these disconnected paradigms into a unified, sequential software pipeline designed to protect smallholder revenue.",
        body_style
    ))

    # Page 5 completes here
    story.append(PageBreak())

    # ==========================================
    # PAGE 6: CONCEPTUAL FRAMEWORK, FEASIBILITY & REFERENCES (DENSE & FULL)
    # ==========================================
    story.append(Paragraph("8. Proposed Conceptual Framework & Architectural Direction", h1_style))
    story.append(Paragraph(
        "To systematically overcome the identified research gaps, the conceptual framework of <b>AgriConnect</b> proposes an integrated four-pillar architecture combining edge artificial intelligence, biological shelf-life categorization, dynamic market valuation, and equitable logistics escrow:",
        body_style
    ))
    story.append(Paragraph(
        "1. <b>Edge Quality Assessment:</b> A lightweight mobile computer vision module combining YOLOv8 for object localization, OpenCV HSV color histogram analysis for ripeness scoring (<i>R</i><sub>score</sub>), and MobileNetV3 for surface defect penalty (<i>D</i><sub>p</sub>) to calculate a Visual Purity Grade (<i>F</i><sub>0</sub>).<br/>"
        "2. <b>Dynamic Mandi Indexing:</b> An algorithmic valuation formula weighting local district (50%), state (30%), and national (20%) Agmarknet market rates scaled by the batch's <i>F</i><sub>0</sub> quality grade.<br/>"
        "3. <b>Spoilage-Constrained Geospatial Filtering:</b> A routing rule that categorizes commodities into Short, Medium, and Long shelf-life tiers and suppresses buyer matches where driving distance exceeds safe biological limits (<i>D</i><sub>driving</sub> &lt; <i>D</i><sub>max</sub>).<br/>"
        "4. <b>Shared Logistics Escrow:</b> A 50/50 freight cost split between farmer and wholesaler backed by digital escrow to provide independent drivers with upfront cash advances.",
        body_style
    ))

    story.append(Paragraph("8.1 Conceptual System Dataflow Architecture", h2_style))
    story.append(Paragraph(
        "The conceptual pipeline follows a sequential dataflow: <b>[Farmer Mobile Capture]</b> &rarr; <b>[Edge YOLOv8 Detection & HSV Grading]</b> &rarr; <b>[Dynamic Agmarknet Valuation]</b> &rarr; <b>[Direct Wholesaler Marketplace Listing]</b> &rarr; <b>[Geospatial Spoilage Filter (<i>D</i> &lt; <i>D</i><sub>max</sub>)]</b> &rarr; <b>[50/50 Digital Escrow Lock & Driver Advance Dispatch]</b>.",
        body_style
    ))

    story.append(Paragraph("9. Preliminary Scope and Feasibility Analysis", h1_style))
    story.append(Paragraph(
        "• <b>Technical Feasibility:</b> Recent breakthroughs in neural network quantization and lightweight backbones (YOLOv8, MobileNetV3) enable on-device real-time visual grading on standard 4G Android smartphones without requiring external laboratory hardware.<br/>"
        "• <b>Economic Feasibility:</b> Eliminating 6% to 12% middleman brokerage commissions and splitting transport costs equally delivers a measurable net income increase for smallholder cultivators while ensuring wholesale buyers receive verified produce.<br/>"
        "• <b>Target Commodity Scope:</b> The conceptual study focuses on perishable horticultural crops (tomatoes, leafy greens) and semi-perishable staples (onions, potatoes) along primary Western Maharashtra agricultural corridors.",
        body_style
    ))

    story.append(Paragraph("10. References", h1_style))
    references = [
        "[1] S. Pavithra et al., “Electronic National Agriculture Market (e-NAM): Performance & Challenges,” <i>Agric. Econ. Res. Rev.</i>, vol. 31, pp. 201–210, 2018.",
        "[2] V. Senthil Kumar et al., “FarmKart—E-Farm Connect: Smart Marketplace with Delivery Tracking,” <i>IJARSCT</i>, vol. 5, no. 1, pp. 112–119, 2025.",
        "[3] V. V. Yemul et al., “Crop2Cart: Location-Based Direct Marketplace for Agricultural Products,” <i>IJARSCT</i>, vol. 6, no. 2, pp. 355–362, 2026.",
        "[4] R. Kadam et al., “Farm Connect Application: Bridging Farmers and Consumers with Blockchain,” <i>IJIRSET</i>, vol. 14, no. 4, Apr. 2025.",
        "[5] K. Chauhan et al., “Mobile App for Direct Market Access for Farmers,” <i>Int. J. Res. Appl. Sci. Eng. Technol.</i>, vol. 13, no. 5, 2025.",
        "[6] X. Zhu, L. Ren, et al., “A Systematic Review of Deep Learning-Based Object Detection Methods for Crop Grading,” <i>CABI Agric. Biosci.</i>, vol. 6, no. 1, 2025.",
        "[7] Y. Fu and D.-W. Sun, “Advancing Fruit Quality Monitoring with Artificial Intelligence Non-Destructive Technologies,” <i>Food Eng. Rev.</i>, vol. 18, pp. 112–134, 2026.",
        "[8] A. Howard et al., “Searching for MobileNetV3,” in <i>Proc. IEEE/CVF Int. Conf. Comput. Vis. (ICCV)</i>, Seoul, Korea, 2019, pp. 1314–1324.",
        "[9] R. Samant et al., “Freshness to Forecast: Smart Pricing & Quality Detection via YOLOv8,” <i>Int. J. Comput.</i>, vol. 25, no. 2, pp. 343–354, 2026.",
        "[10] S. Esfandiari Fard et al., “Multi-Task NoisyViT for Freshness Detection,” <i>Sensors</i>, vol. 25, no. 19, p. 5955, 2025.",
        "[11] A. Abougharib et al., “Remaining Shelf-Life Estimation of Fresh Fruits and Vegetables During Transportation,” <i>IEEE Access</i>, vol. 11, pp. 8845–8861, 2023.",
        "[12] F. Duan et al., “Data-Driven Virtual Sensor Systems for Dynamic Temperature Monitoring in Food Chains,” <i>J. Stored Prod. Res.</i>, vol. 115, p. 102844, 2026.",
        "[13] M. Rashvand et al., “Artificial Intelligence for Prediction of Shelf-Life of Various Food Products,” <i>J. Food Eng.</i>, vol. 362, p. 111762, 2025.",
        "[14] L. Kitinoja and A. A. Kader, “Measuring Postharvest Losses of Fresh Fruits and Vegetables,” <i>PEF White Paper</i>, no. 15-02, 2015.",
        "[15] S. Zhu et al., “Optimization Research on Vehicle Routing for Fresh Agricultural Products Based on Freshness-Keeping Cost,” <i>Sustainability</i>, vol. 13, no. 12, p. 6650, 2021.",
        "[16] H. Chen et al., “Optimization of Transportation Routing for Fresh Food by Improved Ant Colony Algorithm,” <i>Comput. Intell. Neurosci.</i>, vol. 2019, 2019.",
        "[17] A. Fahmy et al., “Fresh Produce Supply Chain Network Design and Management Using Swarm Intelligence,” <i>Sustainability</i>, vol. 16, no. 8, p. 3201, 2024.",
        "[18] P. Krishnan and R. Srinivasan, “Digital Marketplace and FinTech to Support Agriculture,” <i>J. Agric. Finance</i>, vol. 9, no. 1, pp. 45–58, 2023.",
        "[19] R. Soy and A. Salwadkar, “Digital Agriculture for Food Security: AI-Driven Decision Support for Smallholder Farmers,” <i>Discov. Food</i>, vol. 4, no. 1, p. 78, 2024."
    ]
    for ref in references:
        story.append(Paragraph(ref, ref_style))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF generated successfully at: {pdf_path}")

if __name__ == "__main__":
    generate_pdf()
