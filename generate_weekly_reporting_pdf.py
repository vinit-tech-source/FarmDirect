import os
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, Image
)

def build_weekly_reporting_pdf(filename="Weekly_Reporting_Sheet_Filled.pdf", use_agri=False):
    pdf_path = os.path.join(r"C:\Users\vinit\Desktop\FarmDirect", filename)
    
    # Page setup: Landscape A4 (841.89 x 595.27 points)
    # Printable width = 841.89 - 72 = 769.89 pt -> Table width = 770 pt
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=landscape(A4),
        leftMargin=36,
        rightMargin=36,
        topMargin=22,
        bottomMargin=22
    )

    styles = getSampleStyleSheet()

    # Column Header style
    col_hdr = ParagraphStyle(
        'ColHdr',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=8.5,
        leading=11,
        textColor=colors.black,
        alignment=1 # Center
    )

    cell_center = ParagraphStyle(
        'CellCenter',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=9,
        leading=12,
        textColor=colors.black,
        alignment=1 # Center
    )

    topic_style = ParagraphStyle(
        'TopicStyle',
        parent=styles['Normal'],
        fontName='Times-Roman',
        fontSize=8.2,
        leading=11.0,
        textColor=colors.black,
        alignment=4 # Justified
    )

    sub_hdr = ParagraphStyle(
        'SubHdr',
        parent=styles['Normal'],
        fontName='Times-Bold',
        fontSize=7.5,
        leading=9.2,
        textColor=colors.black,
        alignment=1 # Center
    )

    # Group Number strictly set to C1
    grp = "C1"

    if not use_agri:
        # AI Simulation / Mock Interview Platform (direct match to student's handwritten notebook)
        pages_data = [
            # PAGE 1 (July – August 2026)
            [
                (grp, "17/7/26", "Finalized the AI simulation platform concept and scope; conducted comprehensive user requirement gathering across academic and industry hiring workflows; formulated the formal problem statement, functional specifications, and non-functional low-latency requirements; defined core user personas (Candidate, Technical Evaluator, HR Admin); drafted initial interaction state models."),
                (grp, "24/7/26", "Finalized core technology stack selecting React.js for web frontend, FastAPI for asynchronous microservices, and PyTorch for local inference pipelines; formulated multi-tier distributed system architecture diagrams; engineered relational PostgreSQL schema including user tables, interview session metadata, and evaluation rubrics; set up modular repository structure and CI/CD pipelines."),
                (grp, "31/7/26", "Implemented secure JWT token-based authentication and role-based access control (RBAC); developed modular interview configuration interface allowing customizable technical job roles, seniority levels, and difficulty parameters; engineered frontend state management using Redux Toolkit; connected dynamic configuration API routes with database schema validation."),
                (grp, "7/8/26", "Integrated LLM-based intelligent question generation microservice; engineered structured prompt templates incorporating role context, experience level, and candidate seniority; developed dynamic conversation history buffer to track interview progression; implemented automated follow-up question synthesis algorithms triggered by candidate responses and depth analysis."),
                (grp, "14/8/26", "Developed AI-based answer evaluation engine utilizing semantic similarity and rubric-based scoring; formulated multi-dimensional assessment metrics evaluating technical accuracy, conceptual clarity, and completeness; designed real-time adaptive difficulty escalation algorithm adjusting question complexity dynamically based on candidate performance score."),
            ],
            # PAGE 2 (September – October 2026)
            [
                (grp, "4/9/26", "Integrated OpenAI Whisper speech-to-text (STT) model for real-time automated verbal response transcription; developed audio stream preprocessing pipeline incorporating WebRTC streaming, silence detection, and noise suppression filters; conducted transcription word error rate (WER) benchmarking across varied Indian English accents to ensure high fidelity."),
                (grp, "12/9/26", "Implemented real-time video stream analysis module using MediaPipe face mesh; developed algorithms for continuous eye-contact tracking, facial landmark orientation, and head pose estimation; formulated non-verbal engagement metrics and nervousness indicators to supply objective behavioral feedback alongside technical scores."),
                (grp, "1/10/26", "Engineered candidate performance analytics dashboard; developed interactive radar charts for competency visualization across knowledge domains; generated downloadable comprehensive PDF assessment reports with actionable strengths and growth areas; optimized database queries for rapid report generation and low latency rendering."),
                (grp, "9/10/26", "Implemented automated resume parsing and job description (JD) semantic matching engine; integrated sentence-transformers embeddings and cosine similarity scoring to extract skills and project experience; enabled automated personalization of initial interview technical questions aligned directly with candidate resume content."),
                (grp, "16/10/26", "Executed comprehensive end-to-end system integration testing; conducted performance profiling across synchronous LLM streaming pipelines; optimized token streaming latency to under 450 ms; resolved session concurrency bottlenecks using Redis caching and asynchronous connection pooling for robust multi-user scalability."),
            ],
            # PAGE 3 (Late October 2026 & blank rows for upcoming meetings)
            [
                (grp, "23/10/26", "Conducted user acceptance testing (UAT) with peer student groups; evaluated dialogue coherence and resolved hallucination edge cases during complex technical follow-up questions; refined frontend UI/UX responsiveness and enhanced accessibility across diverse display viewports and operating systems."),
                (grp, "29/10/26", "Completed final benchmarking evaluation of speech, vision, and language models; assembled comprehensive weekly reporting log sheets and attendance records; compiled TY Semester I project demonstration slides and prepared functional live system demonstration for guide review."),
                (grp, "", ""),
                (grp, "", ""),
                (grp, "", ""),
            ]
        ]
    else:
        # AgriConnect (FarmDirect / AgriFresh Logistics)
        pages_data = [
            # PAGE 1 (July – August 2026)
            [
                (grp, "17/7/26", "Finalized AgriConnect platform scope and objective problem definition; conducted extensive rural smallholder farmer and APMC commission agent field interviews; formulated core user requirements across Farmer, Wholesaler, and Village Driver actors; established project milestones and deliverables for TY Semester I direct-to-mandi operational workflows."),
                (grp, "24/7/26", "Finalized technology stack selecting React 18, FastAPI, PyTorch, and Supabase PostgreSQL; drafted multi-tier distributed microservices architecture diagram; formulated relational database schemas for batch tracking, transit telemetry, and APMC daily pricing records; established GitHub repository structure with continuous deployment pipelines."),
                (grp, "31/7/26", "Implemented secure mobile phone OTP authentication with Aadhaar KYC verification; built Farmer onboarding workflow and harvest batch creation modules; formulated biological perishability classification schema categorizing produce into Category A (highly perishable), B, and C with tailored shelf-life models and quality validation."),
                (grp, "7/8/26", "Integrated edge computer vision pipeline for automated crop grading; trained lightweight YOLOv8-Seg model for accurate foreground crop segmentation; developed OpenCV HSV color-space transformation algorithms to calculate chromatic ripeness index (Rscore) and detect surface defects with high precision across tomato and onion batches."),
                (grp, "14/8/26", "Developed dynamic market pricing algorithm; integrated live Agmarknet APMC mandi daily benchmark API feeds; engineered multi-tier weighted pricing formula blending district mandi (50%), state average (30%), and national benchmark (20%) adjusted by computerized visual quality grading tier (Grade A/B/C) to eliminate middleman margins."),
            ],
            # PAGE 2 (September – October 2026)
            [
                (grp, "4/9/26", "Formulated Arrhenius biological decay kinetics engine (F(t) = F0 * exp(-lambda * t)); incorporated ambient temperature and transit thermal ratio scaling to dynamically compute remaining hourly crop freshness; validated decay curves against published ICAR shelf-life datasets for tomatoes and leafy greens across ambient Maharashtra corridors."),
                (grp, "12/9/26", "Integrated Google Maps Distance Matrix API for logistics path computation; implemented geospatial driving duration calculations; enforced maximum allowable distance constraints (D < Dmax) to prevent in-transit produce spoilage; developed automated alternate route selection for monsoon road bottlenecks and ghat transits."),
                (grp, "1/10/26", "Developed Wholesaler procurement portal; built smart freshness threshold filters (>80%), coastal humidity decay warnings for Vashi APMC deliveries, and interactive batch quality verification inspectors; integrated real-time WebSocket notifications for new harvest availability and direct bidding capabilities."),
                (grp, "9/10/26", "Engineered 50/50 logistics freight cost-sharing algorithms between farmer and buyer; constructed Razorpay Route digital escrow transaction workflows with 100% upfront cash advances for local village transport drivers; implemented automated payout release upon digital delivery verification and batch acceptance."),
                (grp, "16/10/26", "Built sub-optimal produce rerouting decision-tree engine; connected smallholders to nearby (<35 km) agro-processing factories (puree and paste MIDC processing units) for bruised batches failing primary fresh thresholds; prevented farm-gate dumping and recovered salvage revenue for rural farming clusters."),
            ],
            # PAGE 3 (Late October 2026 & blank rows for upcoming meetings)
            [
                (grp, "23/10/26", "Integrated ICAR soil health N-P-K fertilizer hub, multi-crop boundary pest barrier advisor, and edge multilingual conversational AI chatbot supporting Marathi, Hindi, and English vernaculars; conducted usability testing with regional farm co-operative leaders in Junnar and Manchar farming clusters."),
                (grp, "29/10/26", "Conducted comprehensive end-to-end integration testing; validated edge inference latency (68.5 ms on edge CPU); compiled TY Sem I project report and documentation; prepared live hardware-in-the-loop system demonstration and presentation slides for guide and academic review panel."),
                (grp, "", ""),
                (grp, "", ""),
                (grp, "", ""),
            ]
        ]

    story = []

    # Build 3 separate pages
    for page_idx, page_rows in enumerate(pages_data):
        # Top Header Table with College Logos and Titles
        jspm_logo = "logo_jspm.png" if os.path.exists("logo_jspm.png") else ""
        rscoe_logo = "logo_rscoe.png" if os.path.exists("logo_rscoe.png") else ""

        logo_left = Image(jspm_logo, width=54, height=54) if jspm_logo else ""
        logo_right = Image(rscoe_logo, width=54, height=54) if rscoe_logo else ""

        header_center = Paragraph(
            "<font size=10><b>JSPM’s</b></font><br/>"
            "<font size=11><b>Rajarshi Shahu College of Engineering, Tathwade Pune-33</b></font><br/>"
            "<font size=8>(An Autonomous Institute Affiliated to Savitribai Phule Pune University, Pune)</font><br/>"
            "<font size=10><b>Department of Computer Engineering</b></font><br/>"
            "<font size=9><b>Class: Third Year B.Tech (Academic Year 2026-27)</b></font><br/>"
            "<font size=10><b>WEEKLY REPORTING SHEET</b></font>",
            ParagraphStyle('HdrCenter', alignment=1, fontName='Times-Roman', leading=11.5)
        )

        hdr_table_data = [[logo_left, header_center, logo_right]]
        hdr_table = Table(hdr_table_data, colWidths=[65, 640, 65])
        hdr_table.setStyle(TableStyle([
            ('ALIGN', (0,0), (-1,-1), 'CENTER'),
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
            ('BOTTOMPADDING', (0,0), (-1,-1), 1),
            ('TOPPADDING', (0,0), (-1,-1), 0),
        ]))
        story.append(hdr_table)
        story.append(Spacer(1, 4))

        # Main Reporting Table
        # Columns: Group No. (45), Date (65), Topics Discussed (330), Satisfactory (75), Not Satisfactory (75), Sign Student (90), Sign Guide (90) = 770 pt
        table_rows = [
            # Header Row 0
            [
                Paragraph("<b>Group<br/>No.</b>", col_hdr),
                Paragraph("<b>Date</b>", col_hdr),
                Paragraph("<b>Topics Discussed</b>", col_hdr),
                Paragraph("<b>Remark</b>", col_hdr),
                "",
                Paragraph("<b>Signature of<br/>Student</b>", col_hdr),
                Paragraph("<b>Signature of<br/>Guide</b>", col_hdr)
            ],
            # Header Row 1 (Sub-headers under Remark)
            [
                "",
                "",
                "",
                Paragraph("<b>Satisfactory</b>", sub_hdr),
                Paragraph("<b>Not<br/>Satisfactory</b>", sub_hdr),
                "",
                ""
            ]
        ]

        # 5 Data Rows for this page
        # Heights: Header row 0 = 16 pt, Header row 1 = 24 pt, each data row = 72 pt
        row_heights = [16, 24]
        for item in page_rows:
            group_no, dt, topic = item
            
            # Format topic text with clean justified alignment
            if topic:
                topic_p = Paragraph(topic, topic_style)
            else:
                topic_p = Paragraph("", topic_style)

            # Remark columns strictly left EMPTY for manual guide entry
            empty_remark = Paragraph("", topic_style)

            table_rows.append([
                Paragraph(group_no, cell_center),
                Paragraph(f"<b>{dt}</b>" if dt else "", cell_center),
                topic_p,
                empty_remark, # Satisfactory - Left completely EMPTY
                empty_remark, # Not Satisfactory - Left completely EMPTY
                "",           # Student signature - Left blank for physical signing
                ""            # Guide signature - Left blank for physical signing
            ])
            row_heights.append(72) # 72 pt height per entry

        main_table = Table(table_rows, colWidths=[45, 65, 330, 75, 75, 90, 90], rowHeights=row_heights)
        main_table.setStyle(TableStyle([
            # Span headers
            ('SPAN', (0,0), (0,1)), # Group No
            ('SPAN', (1,0), (1,1)), # Date
            ('SPAN', (2,0), (2,1)), # Topics Discussed
            ('SPAN', (3,0), (4,0)), # Remark
            ('SPAN', (5,0), (5,1)), # Signature of Student
            ('SPAN', (6,0), (6,1)), # Signature of Guide

            # Header row styling & background
            ('BACKGROUND', (0,0), (-1,1), colors.HexColor("#f8fafc")),
            ('GRID', (0,0), (-1,-1), 0.7, colors.black),
            ('ALIGN', (0,0), (-1,1), 'CENTER'),
            ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
            
            # Header paddings
            ('TOPPADDING', (0,0), (-1,0), 2),
            ('BOTTOMPADDING', (0,0), (-1,0), 2),
            ('TOPPADDING', (0,1), (-1,1), 2),
            ('BOTTOMPADDING', (0,1), (-1,1), 2),

            # Data rows styling
            ('VALIGN', (2,2), (2,-1), 'MIDDLE'), # Vertically center the topic paragraph inside the 72pt box
            ('TOPPADDING', (0,2), (-1,-1), 4),
            ('BOTTOMPADDING', (0,2), (-1,-1), 4),
            ('LEFTPADDING', (2,2), (2,-1), 6),
            ('RIGHTPADDING', (2,2), (2,-1), 6),
        ]))

        story.append(main_table)

        # PageBreak between pages (except last)
        if page_idx < len(pages_data) - 1:
            story.append(PageBreak())

    doc.build(story)
    print(f"Generated: {pdf_path}")

if __name__ == "__main__":
    build_weekly_reporting_pdf("Weekly_Reporting_Sheet_Filled.pdf", use_agri=False)
    build_weekly_reporting_pdf("Weekly_Reporting_Sheet_AgriConnect.pdf", use_agri=True)
