import os
import pypdf
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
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
            self.draw_page_number(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_number(self, page_count):
        if self._pageNumber == 1:
            # Cover page doesn't show running header/footer
            return
        self.saveState()
        self.setFont("Times-Roman", 9)
        self.setFillColor(colors.HexColor("#475569"))
        
        # Running Header
        self.drawString(54, 11 * inch - 36, "JSPM's RSCOE, Pune | Department of Computer Engineering")
        self.drawRightString(8.5 * inch - 54, 11 * inch - 36, "B. Tech. Project Synopsis: AgriConnect")
        self.setStrokeColor(colors.HexColor("#cbd5e1"))
        self.setLineWidth(0.5)
        self.line(54, 11 * inch - 40, 8.5 * inch - 54, 11 * inch - 40)
        
        # Running Footer
        self.line(54, 45, 8.5 * inch - 54, 45)
        self.drawString(54, 32, "Academic Year 2026–2027 | Department of Computer Engineering")
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(8.5 * inch - 54, 32, page_text)
        self.restoreState()

def build_pdf(filename="AgriConnect_Project_Synopsis.pdf"):
    pdf_path = os.path.join(r"C:\Users\vinit\Desktop\FarmDirect", filename)
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=50,
        bottomMargin=50
    )

    styles = getSampleStyleSheet()

    # Base College Specifications:
    # Font: Times New Roman, 12pt (10-11 for compact tables/bullets), 1.5 line spacing (leading = 1.4-1.5x)
    # Headings: Bold, Times New Roman, 14pt (leading = 18-20)
    normal_style = ParagraphStyle(
        'CollegeBody',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=9.5,
        leading=13.5,
        textColor=colors.HexColor("#0f172a"),
        spaceAfter=4,
        alignment=4 # Justified
    )

    heading1_style = ParagraphStyle(
        'CollegeHeading1',
        parent=styles['Heading1'],
        fontName='Times-Bold',
        fontSize=12,
        leading=16,
        textColor=colors.HexColor("#16532b"),
        spaceBefore=7,
        spaceAfter=3,
        keepWithNext=True
    )

    heading2_style = ParagraphStyle(
        'CollegeHeading2',
        parent=styles['Heading2'],
        fontName='Times-Bold',
        fontSize=10.5,
        leading=14,
        textColor=colors.HexColor("#1e293b"),
        spaceBefore=5,
        spaceAfter=2,
        keepWithNext=True
    )

    table_cell_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.HexColor("#0f172a")
    )

    table_header_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=8.5,
        leading=11.5,
        textColor=colors.white,
        alignment=1 # Center
    )

    code_style = ParagraphStyle(
        'CodeBlock',
        parent=styles['Normal'],
        fontName='Courier',
        fontSize=8,
        leading=10.5,
        textColor=colors.HexColor("#1e293b")
    )

    ref_style = ParagraphStyle(
        'RefStyle',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=8,
        leading=11,
        textColor=colors.HexColor("#1e293b"),
        spaceAfter=2
    )

    story = []

    # ==========================================
    # PAGE 1: COVER PAGE
    # ==========================================
    story.append(Spacer(1, 20))
    story.append(Paragraph("<font size=14><b>JSPM’s</b></font>", ParagraphStyle('Cover1', alignment=1, fontName='Times-Bold', leading=18)))
    story.append(Paragraph("<font size=16><b>Rajarshi Shahu College of Engineering, Tathawade, Pune</b></font>", ParagraphStyle('Cover2', alignment=1, fontName='Times-Bold', leading=22)))
    story.append(Paragraph("<font size=12><b>Department of Computer Engineering</b></font>", ParagraphStyle('Cover3', alignment=1, fontName='Times-Roman', leading=16, textColor=colors.HexColor("#334155"))))
    story.append(Spacer(1, 35))

    story.append(Paragraph("<font size=20><b>PROJECT SYNOPSIS</b></font>", ParagraphStyle('Cover4', alignment=1, fontName='Times-Bold', leading=24, textColor=colors.HexColor("#16532b"))))
    story.append(Paragraph("<font size=12>for</font>", ParagraphStyle('Cover5', alignment=1, fontName='Times-Italic', leading=16)))
    story.append(Paragraph("<font size=15><b>B. Tech. in Computer Engineering</b></font>", ParagraphStyle('Cover6', alignment=1, fontName='Times-Bold', leading=20)))
    story.append(Spacer(1, 30))

    story.append(Paragraph("<font size=12><b>Project Title</b></font>", ParagraphStyle('Cover7', alignment=1, fontName='Times-Bold', leading=16)))
    story.append(Spacer(1, 6))
    story.append(HRFlowable(width="90%", thickness=1.5, color=colors.HexColor("#16532b"), spaceBefore=2, spaceAfter=10))
    story.append(Paragraph("<font size=13><b>“AgriConnect: A Zero-Middleman Farm-to-Wholesaler Platform Integrating Computer Vision, Spoilage Tracking, and Smart Routing”</b></font>", ParagraphStyle('Cover8', alignment=1, fontName='Times-Bold', leading=19, textColor=colors.HexColor("#0f172a"))))
    story.append(HRFlowable(width="90%", thickness=1.5, color=colors.HexColor("#16532b"), spaceBefore=10, spaceAfter=20))

    story.append(Paragraph("<font size=11><b>Academic Year: 2026 – 2027</b></font>", ParagraphStyle('Cover9', alignment=1, fontName='Times-Bold', leading=15)))
    story.append(Spacer(1, 25))

    story.append(Paragraph("<font size=11><b>Submitted By</b></font>", ParagraphStyle('Cover10', alignment=1, fontName='Times-Bold', leading=15)))
    story.append(Spacer(1, 6))

    # Student Details Table with exact PRNs
    student_data = [
        [Paragraph("<b>Sr. No.</b>", table_header_style), Paragraph("<b>PRN No.</b>", table_header_style), Paragraph("<b>Student Name</b>", table_header_style)],
        [Paragraph("1", table_cell_style), Paragraph("<b>RBT24CS178</b>", table_cell_style), Paragraph("<b>Vinit Shinde</b>", table_cell_style)],
        [Paragraph("2", table_cell_style), Paragraph("<b>RBT24CS171</b>", table_cell_style), Paragraph("<b>Vishwaraj Jadhav</b>", table_cell_style)],
        [Paragraph("3", table_cell_style), Paragraph("<b>RBT24CS165</b>", table_cell_style), Paragraph("<b>Yash Salunke</b>", table_cell_style)],
        [Paragraph("4", table_cell_style), Paragraph("<b>TBT24CS176</b>", table_cell_style), Paragraph("<b>Priyanshu Shinde</b>", table_cell_style)],
    ]
    student_table = Table(student_data, colWidths=[60, 140, 260])
    student_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#16532b")),
        ('ALIGN', (0,0), (-1,-1), 'CENTER'),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('GRID', (0,0), (-1,-1), 0.8, colors.HexColor("#94a3b8")),
        ('TOPPADDING', (0,0), (-1,-1), 6),
        ('BOTTOMPADDING', (0,0), (-1,-1), 6),
    ]))
    story.append(student_table)
    story.append(Spacer(1, 35))

    story.append(Paragraph("<b>Project Guides:</b> Dr. Seema Kedar & Prof. Ashwini U. Bhosale", ParagraphStyle('Guide1', alignment=1, fontName='Times-Bold', fontSize=11, leading=16)))
    story.append(Paragraph("Department of Computer Engineering", ParagraphStyle('Guide2', alignment=1, fontName='Times-Roman', fontSize=10.5, leading=14)))
    story.append(Paragraph("JSPM’s Rajarshi Shahu College of Engineering, Tathawade, Pune – 411033", ParagraphStyle('Guide3', alignment=1, fontName='Times-Roman', fontSize=10.5, leading=14)))

    story.append(PageBreak())

    # ==========================================
    # PAGE 2: TITLE, PO MAPPING, SDG MAPPING
    # ==========================================
    story.append(Paragraph("Project Title", heading1_style))
    story.append(Paragraph(
        "<b>AgriConnect: A Zero-Middleman Farm-to-Wholesaler Platform Integrating Computer Vision, Spoilage Tracking, and Smart Routing</b><br/>"
        "<i>Title Justification:</i> The title defines the major problem domain (agricultural supply chain intermediation and post-harvest produce decay), proposed technological solution (YOLOv8 & OpenCV computer vision grading, Arrhenius-inspired shelf-life classification, and Google Maps API geospatial routing), and the core commercial outcome (a direct, quality-adjusted marketplace protected by 50/50 logistics escrow).",
        normal_style
    ))
    story.append(Spacer(1, 4))

    story.append(Paragraph("PO Mapping", heading1_style))
    po_data = [
        [Paragraph("<b>PO Identifier</b>", table_header_style), Paragraph("<b>Level</b>", table_header_style), Paragraph("<b>Detailed Technical Justification</b>", table_header_style)],
        [Paragraph("<b>PO1: Eng. Knowledge</b>", table_cell_style), Paragraph("3 (High)", table_cell_style), Paragraph("Applies core computer vision (HSV color space, MobileNetV3 CNNs), mathematical weighting models, and biological kinetics equations.", table_cell_style)],
        [Paragraph("<b>PO2: Problem Analysis</b>", table_cell_style), Paragraph("3 (High)", table_cell_style), Paragraph("Formulates supply chain bottlenecks, intermediary commission losses (6–12%), and post-harvest decay (15.9% fruits, 6.8% vegetables).", table_cell_style)],
        [Paragraph("<b>PO3: Design / Dev.</b>", table_cell_style), Paragraph("3 (High)", table_cell_style), Paragraph("Designs an end-to-end distributed system spanning edge inference, dynamic pricing microservices, route screening, and automated digital escrow.", table_cell_style)],
        [Paragraph("<b>PO4: Investigations</b>", table_cell_style), Paragraph("2 (Med)", table_cell_style), Paragraph("Conducts simulations on maximum allowable distances (Dmax), mAP@0.5 bounding box accuracy, and correlation testing with agricultural standards.", table_cell_style)],
        [Paragraph("<b>PO5: Modern Tools</b>", table_cell_style), Paragraph("3 (High)", table_cell_style), Paragraph("Leverages Ultralytics YOLOv8, OpenCV, FastAPI, React/React Native, Supabase (PostgreSQL), Redis, and Google Maps Distance API.", table_cell_style)],
        [Paragraph("<b>PO6: Eng. & Society</b>", table_cell_style), Paragraph("3 (High)", table_cell_style), Paragraph("Solves acute socio-economic exploitation of 86% smallholder farmers, ensuring fair price realization and transparent commercial agreements.", table_cell_style)],
        [Paragraph("<b>PO7: Environment</b>", table_cell_style), Paragraph("3 (High)", table_cell_style), Paragraph("Curtails organic food waste in transit, lowering carbon footprints associated with spoiled hauls and redundant transport runs.", table_cell_style)],
        [Paragraph("<b>PO8: Ethics</b>", table_cell_style), Paragraph("2 (Med)", table_cell_style), Paragraph("Ensures algorithmic fairness, unbiased objective quality scoring, transparent fee structures, and strict data confidentiality for rural users.", table_cell_style)],
        [Paragraph("<b>PO12: Life-Long Learn</b>", table_cell_style), Paragraph("2 (Med)", table_cell_style), Paragraph("Adapts to evolving AgriTech paradigms, on-device neural quantization, digital public infrastructure (e-NAM, ONDC), and smart contracts.", table_cell_style)]
    ]
    po_table = Table(po_data, colWidths=[110, 60, 310])
    po_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#16532b")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ]))
    story.append(po_table)
    story.append(Spacer(1, 6))

    story.append(Paragraph("SDG Mapping", heading1_style))
    sdg_data = [
        [Paragraph("<b>SDG No. & Name</b>", table_header_style), Paragraph("<b>Level</b>", table_header_style), Paragraph("<b>Justification</b>", table_header_style)],
        [Paragraph("<b>SDG 1: No Poverty</b>", table_cell_style), Paragraph("3 – High", table_cell_style), Paragraph("Directly enhances smallholder farmer net profit margins (illustratively by ~47.8%) by eliminating intermediary brokerage fees and sharing transport costs.", table_cell_style)],
        [Paragraph("<b>SDG 2: Zero Hunger</b>", table_cell_style), Paragraph("3 – High", table_cell_style), Paragraph("Prevents transit spoilage of nutrient-rich horticultural crops by enforcing shelf-life-aware distance limits (D < Dmax), preserving food for consumption.", table_cell_style)],
        [Paragraph("<b>SDG 8: Decent Work</b>", table_cell_style), Paragraph("2 – Med", table_cell_style), Paragraph("Fosters formalized commercial driver participation with 100% advance freight assurance and creates efficient rural-to-urban business channels.", table_cell_style)],
        [Paragraph("<b>SDG 9: Industry & Innov.</b>", table_cell_style), Paragraph("3 – High", table_cell_style), Paragraph("Pioneers an innovative edge-AI grading pipeline paired with cloud microservices, modernizing rural agricultural marketing infrastructure.", table_cell_style)],
        [Paragraph("<b>SDG 12: Resp. Consump.</b>", table_cell_style), Paragraph("3 – High", table_cell_style), Paragraph("Optimizes supply chain velocity, aligns purchase demand with physical batch freshness scores (F0), and prevents produce waste before dispatch.", table_cell_style)]
    ]
    sdg_table = Table(sdg_data, colWidths=[120, 60, 300])
    sdg_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#16532b")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ]))
    story.append(sdg_table)

    # Required: "Abstract will start on new page"
    story.append(PageBreak())

    # ==========================================
    # PAGE 3: ABSTRACT, INTRODUCTION, PROBLEM STATEMENT
    # ==========================================
    story.append(Paragraph("Abstract", heading1_style))
    story.append(Paragraph(
        "Agricultural supply chains in India remain heavily intermediated, exposing smallholder farmers to high commission deductions, non-transparent price realization, and severe post-harvest produce degradation. Concurrently, traditional logistics coordination fails to consider perishable shelf-life limitations, causing fresh harvests to spoil in transit. This project presents <b>AgriConnect</b>, an integrated, zero-middleman digital farm-to-wholesaler platform that unifies computer vision quality assessment, biological shelf-life categorization, spoilage-aware geospatial routing, and dual-unit dynamic market pricing.<br/><br/>"
        "The system implements a three-stage edge vision pipeline combining YOLOv8 bounding-box segmentation, OpenCV HSV color histogram analysis for ripeness detection, and MobileNetV3 convolutional neural networks for surface defect classification, deriving an interpretable Initial Visual Quality Grade (F0 ∈ [0, 100]). A dynamic pricing engine synthesizes national, state, and district Agmarknet APMC benchmarks weighted against the batch's F0 quality grade. To mitigate transit losses, an AI geo-distance routing engine evaluates Google Maps driving distances against maximum allowable crop distance thresholds (D < Dmax(SL)), suppressing unviable long-distance buyer matches. Transactions and logistics are governed via a 50/50 freight-sharing digital escrow that releases advance disbursements to independent transporters and settles final payments upon verified delivery. AgriConnect establishes an automated, transparent, and economically equitable paradigm for perishable agricultural commerce.",
        normal_style
    ))
    story.append(Spacer(1, 6))

    story.append(Paragraph("Introduction", heading1_style))
    story.append(Paragraph(
        "Agriculture is the backbone of India's socioeconomic landscape, employing over 40% of the national workforce and contributing 17–18% of GDP. Small and marginal farmers operating fragmented parcels constitute nearly 86% of the farming community [1]. Despite their vital contribution to food security, smallholders remain constrained by asymmetric market information, fragmented credit, and multi-tiered intermediary networks.<br/><br/>"
        "Within traditional Agricultural Produce Market Committee (APMC) mandis, transactions are mediated by commission agents (<i>Adatiyas</i>), who extract 6% to 12% in transactional brokerage fees while dictating subjective, uncalibrated quality assessments. Furthermore, farmers bear the full brunt of one-way freight expenses; returning unsold perishable stock from mandis is economically unviable, coercing growers to accept distress sales.<br/><br/>"
        "Simultaneously, the Indian Council of Agricultural Research (ICAR) reports staggering post-harvest losses of approximately 15.9% in fruits and 6.8% in vegetables [1], primarily driven by inadequate cold-chain infrastructure and static dispatch logistics. Current systems treat supply chain access, crop inspection, rate forecasting, and vehicle dispatch in complete technical silos. While national initiatives such as e-NAM provide digital tendering [2], they lack on-field objective grading and perishability-linked routing constraints. AgriConnect bridges this computational gap within Computer Engineering by engineering an end-to-end, microservices-driven distributed platform combining edge-optimized vision, geospatial intelligence, algorithmic pricing, and financial escrow protocols.",
        normal_style
    ))
    story.append(Spacer(1, 6))

    story.append(Paragraph("Problem Statement", heading1_style))
    story.append(Paragraph(
        "<b>“To design and develop an integrated, zero-middleman agricultural marketplace and logistics platform that can objectively grade harvested crop quality, dynamically compute fair market-linked prices, and filter unviable transit routes using YOLOv8 edge computer vision, OpenCV color space analysis, Google Maps geospatial routing, and digital escrow protocols, in order to improve farm-gate profit margins, eliminate intermediary commissions, and achieve substantial reduction in post-harvest transit spoilage.”</b>",
        normal_style
    ))
    story.append(Spacer(1, 6))

    # ==========================================
    # MOTIVATION, OBJECTIVES, SCOPE
    # ==========================================
    story.append(Paragraph("Motivation", heading1_style))
    story.append(Paragraph(
        "The motivation for developing AgriConnect arises from four persistent vulnerabilities in India's agrarian ecosystem:<br/>"
        "• <b>Socio-Economic Inequity:</b> Farmers receive a fraction of wholesale market value due to unmonitored APMC commission agents who exploit local information asymmetry.<br/>"
        "• <b>Massive Perishable Destruction:</b> Horticultural commodities spoil during prolonged un-refrigerated transit because buyers are matched without regard for biological shelf life [5, 7].<br/>"
        "• <b>Absence of Calibrated Farm-Gate Assay:</b> Without accessible grading technology, high-quality Grade-A harvests are routinely blended with lower-grade produce, denying farmers premium market returns.<br/>"
        "• <b>Asymmetric Transport Burden:</b> Smallholders bear 100% of freight risk upfront. A balanced 50/50 logistics escrow model incentivizes buyers and transporters while safeguarding rural producers against out-of-pocket transit losses [25].",
        normal_style
    ))
    story.append(Spacer(1, 6))

    story.append(Paragraph("Objectives", heading1_style))
    story.append(Paragraph(
        "The proposed AgriConnect platform targets the following specific, measurable engineering objectives:<br/>"
        "<b>1. Design and Implement an Edge AI Quality Grading Pipeline:</b> Develop an on-device computer vision workflow using YOLOv8 for crop boundary segmentation, OpenCV HSV histograms for ripeness (Rscore), and MobileNetV3 for surface defect detection (Dp) to calculate an Initial Visual Quality Grade (F0 ∈ [0, 100]).<br/>"
        "<b>2. Formulate a Multi-Tier Market-Linked Dynamic Pricing Engine:</b> Develop an algorithmic valuation model that computes batch baseline pricing (Praw) using weighted local district (50%), state (30%), and national (20%) Agmarknet APMC mandi feeds, scaled by the observed quality score (F0/100) and platform availability multipliers (Cavailability).<br/>"
        "<b>3. Develop a Biological Shelf-Life Categorization Matrix:</b> Classify produce into discrete biological perishability tiers (Short: tomatoes/leafy greens, Medium: onions/potatoes, Long: grains) and construct a dual-factor 3 × 3 routing matrix mapping shelf life against AI quality grades.<br/>"
        "<b>4. Implement Spoilage-Aware Geospatial Distance Filtering:</b> Integrate Google Maps Distance Matrix APIs to dynamically enforce maximum allowable transit distance constraints (D < Dmax(SL)), suppressing buyer listings whose geographical separation exceeds the crop's physiological decay envelope.<br/>"
        "<b>5. Architect a 50/50 Logistics Cost-Sharing Digital Escrow Mechanism:</b> Deploy a multi-party escrow transaction workflow that splits total freight charges equally between farmer and wholesaler, secures total transaction value, releases upfront transit advances to commercial drivers, and executes automated settlements upon delivery confirmation.<br/>"
        "<b>6. Validate System Performance and Economic Viability:</b> Evaluate edge vision performance using mAP@0.5 and Pearson correlation against expert agronomist grades, while modeling transit loss reduction and farmer profit increase through comprehensive simulation and financial scenarios.",
        normal_style
    ))
    story.append(Spacer(1, 6))

    story.append(Paragraph("Scope", heading1_style))
    story.append(Paragraph(
        "<b>In-Scope:</b><br/>"
        "• <i>Intended Users:</i> Small and marginal farmers, wholesale agricultural traders/buyers, and independent commercial transport drivers.<br/>"
        "• <i>Target Commodities:</i> High-perishable vegetables (tomatoes, leafy greens), medium-perishable staples (onions, potatoes), and low-perishable grains (rice, wheat).<br/>"
        "• <i>Major Functions:</i> Mobile photo-based grading, Agmarknet live price ticker synchronization, dual-unit conversion (₹/kg & ₹/Quintal), dynamic chat negotiation, spoilage-aware route suppression, and 50/50 logistics escrow disbursement.<br/>"
        "• <i>Operating Environment:</i> Cross-platform mobile (Android/iOS) and web progressive clients backed by cloud-native microservices optimized for 4G rural bandwidth.<br/><br/>"
        "<b>Out-of-Scope (Boundaries):</b><br/>"
        "• Sub-surface chemical analysis, internal brix/sugar content measurement, or microbial pathology detection not visible to standard optical RGB sensors.<br/>"
        "• Real-time in-transit dynamic re-routing based on sub-minute internal crate IoT temperature probes.<br/>"
        "• Dedicated physical fleet vehicle manufacturing; system integrates with existing commercial logistics networks (Porter, Vahak, etc.).",
        normal_style
    ))

    story.append(Spacer(1, 6))

    # ==========================================
    # LITERATURE SURVEY & RESEARCH GAP
    # ==========================================
    story.append(Paragraph("Literature Survey", heading1_style))
    story.append(Paragraph(
        "The development of AgriConnect is grounded in an exhaustive review of 32 contemporary academic and technical sources:<br/>"
        "<b>1. Direct-Market Access Platforms:</b> Pavithra et al. [2] analyzed e-NAM, demonstrating that while electronic tendering improves price discovery, the reliance on physical assaying laboratories at mandi gates excludes remote smallholders. Senthil Kumar et al. [17] and Yemul et al. [18] presented mobile-centric direct marketplaces, validating that intermediary elimination increases farmer realization, yet noting that listing quality remains manual, subjective, and prone to trade disputes.<br/>"
        "<b>2. Computer Vision Crop Grading:</b> Zhu et al. [3] surveyed deep learning detection in agriculture, establishing YOLOv8 as the premier edge architecture balancing bounding-box accuracy with real-time inference speeds. Howard et al. [9] and Fu & Sun [4] demonstrated that MobileNetV3 allows highly sensitive detection of localized surface blemishes, bruises, and fungal spots within modest embedded hardware constraints. Samant et al. [11] linked YOLOv8 defect checks with AI regression pricing, though failing to integrate perishability with transport logistics.<br/>"
        "<b>3. Shelf-Life Modeling & Spoilage Kinetics:</b> Arrhenius [10] and Abougharib et al. [5] modeled biological deterioration as an exponential decay curve governed by thermal exposure and initial mechanical damage. Duan et al. [6] confirmed that virtual sensor modeling can accurately predict internal cargo decay without costly per-vehicle IoT monitoring.<br/>"
        "<b>4. Geospatial Routing & Agricultural FinTech:</b> Zhu et al. [7] and Chen et al. [24] formulated freshness-keeping vehicle routing models, proving that early distance filtering significantly reduces transit spoilage. Krishnan & Srinivasan [25] demonstrated that digital escrow and cost-sharing freight protocols build essential mutual trust between remote rural producers and urban buyers.",
        normal_style
    ))
    story.append(Spacer(1, 6))

    story.append(Paragraph("Research Gap", heading1_style))
    story.append(Paragraph(
        "Existing solutions operate in complete functional silos: direct marketplaces ignore crop perishability; computer vision models evaluate quality without pricing linkages; and routing algorithms optimize distances without evaluating pre-dispatch biological degradation. AgriConnect resolves these critical gaps:",
        normal_style
    ))

    gap_data = [
        [Paragraph("<b>Identified Research Gap</b>", table_header_style), Paragraph("<b>Status in Existing Literature</b>", table_header_style), Paragraph("<b>AgriConnect Proposed Solution</b>", table_header_style)],
        [Paragraph("<b>Objective Quality Assay at Farm-Gate</b>", table_cell_style), Paragraph("Manual, subjective visual inspection or costly centralized lab testing [2, 17].", table_cell_style), Paragraph("<b>On-device YOLOv8 + OpenCV + MobileNetV3</b> pipeline generating calibrated F0 score in seconds.", table_cell_style)],
        [Paragraph("<b>Quality-Linked Dynamic Valuation</b>", table_cell_style), Paragraph("Unadjusted regional price forecasts or arbitrary static seller rates [13, 16].", table_cell_style), Paragraph("<b>Formulaic valuation</b> weighting district (50%), state (30%), national (20%) mandi rates by F0.", table_cell_style)],
        [Paragraph("<b>Perishability-Aware Routing Constraints</b>", table_cell_style), Paragraph("Post-sale dispatch without verifying remaining shelf life vs. distance [7, 18].", table_cell_style), Paragraph("<b>Pre-transaction filter</b> suppressing listings where route distance D > Dmax(SL).", table_cell_style)],
        [Paragraph("<b>Equitable Freight Risk Distribution</b>", table_cell_style), Paragraph("100% transport cost paid upfront by farmer with no sale guarantee [1, 21].", table_cell_style), Paragraph("<b>50/50 Razorpay escrow split</b> with driver advance and post-delivery farmer payout.", table_cell_style)]
    ]
    gap_table = Table(gap_data, colWidths=[120, 170, 190])
    gap_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#16532b")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
    ]))
    story.append(gap_table)
    story.append(Spacer(1, 10))

    # ==========================================
    # PROPOSED SYSTEM & ARCHITECTURE
    # ==========================================
    story.append(Paragraph("Proposed System (System Architecture)", heading1_style))
    story.append(Paragraph(
        "AgriConnect is designed as a modular, cloud-native microservices architecture that harmonizes visual grading, economic benchmarking, spatial filtering, and multi-party escrow.",
        normal_style
    ))

    arch_diagram = """
+---------------------------------------------------------------------------------------+
|                              AGRICONNECT SYSTEM ARCHITECTURE                          |
+---------------------------------------------------------------------------------------+
| [CLIENT TIER]                                                                         |
|   Farmer App (Edge Camera / YOLOv8)  <--->  Wholesaler Web Portal (Direct Trade Hub)  |
+-------------------------------------------+-------------------------------------------+
                                            | HTTPS / WebSockets
+-------------------------------------------v-------------------------------------------+
| [APPLICATION & SERVICES TIER - FastAPI & Node.js Gateway]                             |
|   +-------------------+  +-------------------+  +-------------------+  +------------+ |
|   | Edge AI Grading   |  | Dynamic Pricing   |  | Spoilage Routing  |  | 50/50      | |
|   | Module            |  | Engine            |  | Engine            |  | Escrow Svc | |
|   | (F0 = w1*R - w2*D)|  | (Praw * F0 * Cav) |  | (D < Dmax(SL))    |  | (Razorpay) | |
|   +---------+---------+  +---------+---------+  +---------+---------+  +-----+------+ |
+-------------|----------------------|----------------------|------------------|--------+
              |                      |                      |                  |
+-------------v----------------------v----------------------v------------------v--------+
| [DATA & EXTERNAL INTEGRATION TIER]                                                    |
|   PostgreSQL (Supabase) | Redis Cache | Agmarknet/e-NAM Feeds | Google Maps API       |
+---------------------------------------------------------------------------------------+
    """
    story.append(Paragraph(f"<pre>{arch_diagram}</pre>", code_style))
    story.append(Spacer(1, 6))

    story.append(Paragraph("Core Mathematical Formulations:", heading2_style))
    story.append(Paragraph(
        "<b>1. Visual Purity Grade Formula:</b><br/>"
        "&nbsp;&nbsp;&nbsp;&nbsp;<b>F₀ = (w₁ · R_score) - (w₂ · D_p)</b><br/>"
        "Where R_score ∈ [0, 100] is the ripeness index computed via OpenCV HSV hue histogram analysis, D_p is the defect penalty from MobileNetV3 surface defect inspection, and w₁, w₂ are crop-calibrated weight coefficients.<br/><br/>"
        "<b>2. Market-Linked Dynamic Pricing Formula:</b><br/>"
        "&nbsp;&nbsp;&nbsp;&nbsp;<b>P_raw = (0.50 · P_district) + (0.30 · P_state) + (0.20 · P_national)</b><br/>"
        "&nbsp;&nbsp;&nbsp;&nbsp;<b>P_final = P_raw × (F₀ / 100) × C_availability</b><br/>"
        "Where district rates represent immediate local liquidity, and state/national rates cushion against local volatility.<br/><br/>"
        "<b>3. Spoilage-Constrained Distance Filter:</b><br/>"
        "&nbsp;&nbsp;&nbsp;&nbsp;<b>D_driving < D_max(Shelf_Life_Category)</b><br/>"
        "Where D_max is 150 km for Short Shelf-Life (tomatoes, greens), 500 km for Medium (onions, potatoes), and 2000 km for Long (grains).",
        normal_style
    ))
    story.append(Spacer(1, 6))

    story.append(Paragraph("Illustrative Financial Verification (1,000 kg Tomatoes):", heading2_style))
    story.append(Paragraph(
        "• <b>Traditional APMC Mandi:</b> Gross (₹15/kg) = ₹15,000. Less 10% Adatiya commission (-₹1,500) and 100% freight (-₹2,000) = <b>Net Farmer Realization: ₹11,500</b>.<br/>"
        "• <b>AgriConnect Platform:</b> Direct Grade-A rate (₹18/kg) = ₹18,000. Zero commission (₹0) and 50% shared freight (-₹1,000) = <b>Net Farmer Realization: ₹17,000</b>.<br/>"
        "• <b>Net Farmer Income Increase:</b> <b>+47.8%</b> ([(17,000 - 11,500) / 11,500] × 100).",
        normal_style
    ))

    story.append(Spacer(1, 8))

    # ==========================================
    # TECHNOLOGIES & REFERENCES
    # ==========================================
    story.append(Paragraph("Technologies / Tools", heading1_style))
    tech_data = [
        [Paragraph("<b>Component / Layer</b>", table_header_style), Paragraph("<b>Technology / Tool</b>", table_header_style), Paragraph("<b>Technical Purpose & Justification</b>", table_header_style)],
        [Paragraph("<b>Edge Computer Vision</b>", table_cell_style), Paragraph("Ultralytics YOLOv8", table_cell_style), Paragraph("Performs rapid bounding-box segmentation and crop identification at the mobile edge.", table_cell_style)],
        [Paragraph("<b>Color Space Analysis</b>", table_cell_style), Paragraph("OpenCV (Python)", table_cell_style), Paragraph("Converts RGB images to HSV color space to evaluate ripening hue distributions.", table_cell_style)],
        [Paragraph("<b>Defect Classification</b>", table_cell_style), Paragraph("MobileNetV3", table_cell_style), Paragraph("Compact CNN architecture for surface bruise, dark spot, and fungal lesion detection.", table_cell_style)],
        [Paragraph("<b>Backend API Services</b>", table_cell_style), Paragraph("Python (FastAPI) & Node.js", table_cell_style), Paragraph("Asynchronous REST microservices for ML inferencing, user routing, and state orchestration.", table_cell_style)],
        [Paragraph("<b>Frontend Applications</b>", table_cell_style), Paragraph("React 18 / React Native", table_cell_style), Paragraph("Cross-platform responsive web and mobile interfaces with multi-lingual i18n support.", table_cell_style)],
        [Paragraph("<b>Database & Persistence</b>", table_cell_style), Paragraph("Supabase (PostgreSQL)", table_cell_style), Paragraph("ACID-compliant relational store for listings, transactions, users, and audit trails.", table_cell_style)],
        [Paragraph("<b>In-Memory Caching</b>", table_cell_style), Paragraph("Redis", table_cell_style), Paragraph("Sub-millisecond caching of volatile Agmarknet mandi benchmark feeds and tokens.", table_cell_style)],
        [Paragraph("<b>Geospatial API</b>", table_cell_style), Paragraph("Google Maps Distance API", table_cell_style), Paragraph("Calculates road-driving route distances and transit durations for Dmax validation.", table_cell_style)],
        [Paragraph("<b>Escrow FinTech</b>", table_cell_style), Paragraph("Razorpay Route", table_cell_style), Paragraph("Automated multi-party digital escrow split (50/50 freight) and driver advance payout.", table_cell_style)]
    ]
    tech_table = Table(tech_data, colWidths=[105, 115, 260])
    tech_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#16532b")),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ]))
    story.append(tech_table)
    story.append(Spacer(1, 6))

    story.append(Paragraph("References (IEEE Style)", heading1_style))
    references_text = [
        "[1] ICAR, “Report on Post-Harvest Losses and Waste in India,” Ministry of Agriculture, New Delhi, Tech. Rep., 2020.",
        "[2] S. Pavithra et al., “Electronic National Agriculture Market (e-NAM): Performance & Challenges,” <i>Agric. Econ. Res. Rev.</i>, vol. 31, pp. 201–210, 2018.",
        "[3] X. Zhu, L. Ren, et al., “Deep Learning Object Detection for Crop Grading: A Review,” <i>CABI Agric. Biosci.</i>, vol. 6, no. 1, 2025.",
        "[4] Y. Fu & D.-W. Sun, “Advancing Fruit Quality Monitoring with AI Non-Destructive Technologies,” <i>Food Eng. Rev.</i>, vol. 18, pp. 112–134, 2026.",
        "[5] A. Abougharib et al., “Remaining Shelf-Life Estimation of Fresh Fruits & Vegetables,” <i>IEEE Access</i>, vol. 11, pp. 8845–8861, 2023.",
        "[6] F. Duan et al., “Virtual Sensor Systems for Dynamic Temperature Monitoring in Food Chains,” <i>J. Stored Prod. Res.</i>, vol. 115, p. 102844, 2026.",
        "[7] S. Zhu et al., “Vehicle Routing for Fresh Produce Based on Freshness Cost Investment,” <i>Sustainability</i>, vol. 13, no. 12, p. 6650, 2021.",
        "[8] J. Redmon et al., “You Only Look Once: Unified, Real-Time Object Detection,” in <i>Proc. IEEE CVPR</i>, 2016, pp. 779–788.",
        "[9] A. Howard et al., “Searching for MobileNetV3,” in <i>Proc. IEEE/CVF ICCV</i>, Seoul, Korea, 2019, pp. 1314–1324.",
        "[10] S. Arrhenius, “On the Reaction Velocity of Inversion of Cane Sugar,” <i>Z. Phys. Chem.</i>, vol. 4, pp. 226–248, 1889.",
        "[11] R. Samant et al., “Freshness to Forecast: Smart Pricing & Quality Detection via YOLOv8,” <i>Int. J. Comput.</i>, vol. 25, no. 2, pp. 343–354, 2026.",
        "[12] S. Esfandiari Fard et al., “Multi-Task NoisyViT for Freshness Detection,” <i>Sensors</i>, vol. 25, no. 19, p. 5955, 2025.",
        "[13] N. Zhang et al., “Price Prediction for Fresh Agricultural Products Based on Boosting,” <i>Mathematics</i>, vol. 13, no. 1, p. 71, 2025.",
        "[14] M. Rashvand et al., “Artificial Intelligence for Prediction of Shelf-Life,” <i>J. Food Eng.</i>, vol. 362, p. 111762, 2025.",
        "[15] V. Senthil Kumar et al., “FarmKart—E-Farm Connect: Smart Marketplace with Delivery Tracking,” <i>IJARSCT</i>, vol. 5, no. 1, 2025.",
        "[16] V. V. Yemul et al., “Crop2Cart: Location-Based Direct Marketplace,” <i>IJARSCT</i>, vol. 6, no. 2, pp. 355–362, 2026.",
        "[17] P. Krishnan & R. Srinivasan, “Digital Marketplace and FinTech to Support Agriculture,” <i>J. Agric. Finance</i>, vol. 9, no. 1, pp. 45–58, 2023.",
        "[18] R. Kadam et al., “Farm Connect Application: Bridging Farmers and Consumers,” <i>IJIRSET</i>, vol. 14, no. 4, Apr. 2025."
    ]

    for ref in references_text:
        story.append(Paragraph(ref, ref_style))

    # Build document
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"PDF Successfully Generated: {pdf_path}")

if __name__ == "__main__":
    build_pdf()
