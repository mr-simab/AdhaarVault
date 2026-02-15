// ============================================
// AADHAAR GRAPH INTELLIGENCE GALLERY
// Complete Graph Data & Filtering Logic
// ============================================
// BRANDING: AdhaarVault: Aadhaar Graph Intelligence Gallery 2025
// By: RescueVault
// Meet Members: Mr.Ashutosh, Mr.Simanchala, Mr.Soumya
// ============================================

// Theme Toggle Functionality
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
}

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
}

function updateThemeButton(theme) {
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        themeBtn.textContent = theme === 'light' ? '🌙 Dark' : '☀️ Light';
        themeBtn.setAttribute('title', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
    }
}

const graphsData = [
    {
        id: 1,
        title: "Monthly Aadhaar Enrollment Trend",
        imageFile: "total_enrollments_over_time.png",
        question: "Why does more than half of annual enrollments occur in January?",
        confidence: "Observed",
        observed: "UIDAI data shows January enrollments are 50%+ of annual volume. Remaining 11 months show minimal activity. This pattern is consistent year-over-year.",
        inferred: "Enrollment spikes are driven by annual campaigns (often tied to government fiscal year start or school calendars). Organic demand alone cannot sustain this volume.",
        impact: "Staff burnout during January peaks. Infrastructure is idle 11 months. Data quality suffers under pressure. Rural and working populations may miss campaigns. Service denial rates spike during high-volume periods.",
        immediateAction: "Track cost per enrollment by month. Measure staff retention during January.",
        structuralAction: "Pilot continuous enrollment in 3–5 states. Test quarterly micro-campaigns instead of annual drives.",
        theme: "enrollment",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 2,
        title: "Enrollment Decline After January",
        imageFile: "monthly_trends_top_5_states.png",
        question: "Why does enrollment collapse immediately after January?",
        confidence: "Observed",
        observed: "Non-January months show <10% of annual volume. February through December are consistently low.",
        inferred: "This is not demand saturation—it is infrastructure saturation. Centers and staffing are sized for campaigns, not continuous operations.",
        impact: "Remaining unenrolled populations (those who miss January campaigns) face barriers for 11 months. Low-demand periods allow deferred maintenance of systems, but staff leave jobs.",
        immediateAction: "Map enrollment completion rates for missed groups. Measure re-enrollment barriers.",
        structuralAction: "Design post-campaign enrollment triage. Create outreach for high-miss demographics.",
        theme: "enrollment",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 3,
        title: "Age Group Distribution (0–5, 5–17, 18+)",
        imageFile: "age_group_composition_by_state.png",
        question: "Why do children dominate new enrollments?",
        confidence: "Observed",
        observed: "Children (5–17) comprise ~60% of new enrollments. Newborns (0–5) are ~20%. Adults (18+) are ~20%.",
        inferred: "System is optimized for school-based enrollment. Newborn integration is weak. Adult saturation is near-complete.",
        impact: "Resource planning is mismatch. Adult enrollment centers are underutilized. Newborn coverage gaps create long-term identity risks. System is optimized for growth cohort, not maintenance.",
        immediateAction: "Audit adult center utilization. Measure newborn enrollment barriers.",
        structuralAction: "Integrate hospitals into newborn enrollment. Shift adult resources to lifecycle updates.",
        theme: "enrollment",
        agegroup: ["0-5", "5-17", "18+"],
        campaign: "campaign"
    },
    {
        id: 4,
        title: "Newborn Enrollment (0–5) vs Birth Rate",
        imageFile: "bio_age_5_17_by_state.png",
        question: "Why is newborn Aadhaar enrollment extremely low relative to births?",
        confidence: "Derived",
        observed: "Census estimates ~26 million births annually in India. Newborn Aadhaar enrollments are <5 million annually.",
        inferred: "Birth registration and Aadhaar enrollment are not integrated. Institutional gaps exist between health systems and UIDAI.",
        impact: "Long-term risk: Children born without early Aadhaar may face delayed access to education, welfare, and services. Reduces inclusivity for poorest cohort.",
        immediateAction: "Partner with health systems. Pilot hospital-based newborn Aadhaar at 5 major institutions.",
        structuralAction: "Mandate Aadhaar issuance at birth. Create single-window enrollment at hospitals.",
        theme: "inclusion",
        agegroup: ["0-5"],
        campaign: "noncampaign"
    },
    {
        id: 5,
        title: "School-age Enrollment (5–17)",
        imageFile: "age_group_trends_demographics_area_chart.png",
        question: "Why does enrollment peak strongly in the 5–17 age group?",
        confidence: "Observed",
        observed: "School-age children show consistent high enrollment. Growth in this cohort outpaces all others.",
        inferred: "Schools are effective enrollment centers. School integration is working. But this may include updates masked as new enrollments.",
        impact: "Schools provide reliable access. But if updates are misclassified as enrollments, system health metrics are distorted. True new enrollment may be lower.",
        immediateAction: "Audit school-based records. Separate new enrollments from updates.",
        structuralAction: "Use schools for mandatory biometric updates at fixed ages (5, 10, 15).",
        theme: "enrollment",
        agegroup: ["5-17"],
        campaign: "campaign"
    },
    {
        id: 6,
        title: "Adult Enrollment (18+)",
        imageFile: "state_wise_adult_enrollments_clustered_bar.png",
        question: "Why is adult enrollment nearly flat?",
        confidence: "Observed",
        observed: "Adult enrollment has been stagnant for 5+ years. No growth trend.",
        inferred: "System has achieved near-complete adult saturation. Remaining unenrolled adults face persistent barriers (documentation, mobility, or choice).",
        impact: "Adult enrollment infrastructure may be oversized. Resources could be redeployed to newborn, school, and update pipelines.",
        immediateAction: "Profile remaining unenrolled adults. Measure barriers.",
        structuralAction: "Consolidate adult enrollment centers. Redeploy capacity to lifecycle services.",
        theme: "enrollment",
        agegroup: ["18+"],
        campaign: "noncampaign"
    },
    {
        id: 7,
        title: "New Enrollment vs Biometric Updates",
        imageFile: "combined_monthly_trends_bio_metrics.png",
        question: "Why do updates form a significant share of biometric activity?",
        confidence: "Derived",
        observed: "Biometric updates now rival new enrollments in volume. Updates are 30–40% of biometric workload.",
        inferred: "System is transitioning from enrollment-dominant to lifecycle-dominant operations. But workflows are not separated. Updates may be misreported as new enrollments.",
        impact: "Data quality is compromised. Resource planning is unclear. Deduplication becomes harder when updates are mixed with enrollments.",
        immediateAction: "Audit data pipelines. Separate update records from new enrollments.",
        structuralAction: "Create dedicated update workflow. Track updates as lifecycle events, not enrollment.",
        theme: "lifecycle",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 8,
        title: "Age-wise Biometric Updates",
        imageFile: "monthly_trends_bio_age_5_17.png",
        question: "Why are updates concentrated among children?",
        confidence: "Observed",
        observed: "School-age children (5–17) show the highest update volume.",
        inferred: "Child biometrics degrade faster than adult biometrics. School integration allows easier updates. But systematic refresh cycles are not institutionalized.",
        impact: "Without regular updates, child biometric quality decays. Authentication failure rates rise. Service denial increases as children age.",
        immediateAction: "Measure child authentication failure rates. Correlate with update recency.",
        structuralAction: "Mandate biometric updates at ages 5, 10, 15. Integrate with school year.",
        theme: "lifecycle",
        agegroup: ["5-17"],
        campaign: "campaign"
    },
    {
        id: 9,
        title: "January Spike in Biometric Updates",
        imageFile: "monthly_trends_bio_age_17.png",
        question: "Why do updates also spike in January?",
        confidence: "Inferred",
        observed: "Biometric updates show the same January spike as enrollments.",
        inferred: "Updates are triggered by campaigns, not by planned lifecycle events. School calendars (January start) align with campaign timing.",
        impact: "Update infrastructure is overloaded in January. Out-of-schedule children miss updates. Update compliance is campaign-dependent, not systematic.",
        immediateAction: "Design decoupled update schedule. Pilot year-round updates.",
        structuralAction: "Link mandatory updates to age milestones, not campaigns.",
        theme: "operations",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 10,
        title: "Urban vs Rural Enrollment Split",
        imageFile: "geographic_distribution_top_20_states.png",
        question: "Why are urban enrollments over-represented relative to population?",
        confidence: "Derived",
        observed: "Urban areas account for 35% of enrollments but ~30% of population. Rural areas show lower-than-expected enrollment.",
        inferred: "Access barriers in rural areas: distance, transportation, fixed center locations. Mobile units exist but may be underutilized.",
        impact: "Rural and vulnerable populations get excluded. Infrastructure bias favors urban convenience over rural equity.",
        immediateAction: "Audit mobile unit deployment and utilization.",
        structuralAction: "Shift rural capacity from fixed to mobile-first. Set rural coverage targets.",
        theme: "inclusion",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 11,
        title: "State-wise Enrollment Distribution",
        imageFile: "top_15_states_total_enrollments.png",
        question: "Why do a few large states dominate enrollments?",
        confidence: "Observed",
        observed: "Top 5 states (UP, TN, MH, etc.) account for ~50% of all enrollments. Smaller states have much lower absolute volume.",
        inferred: "This is largely population-driven, but uneven infrastructure may exacerbate inequality.",
        impact: "Resource allocation may not be need-weighted. Smaller states may receive less per-capita support.",
        immediateAction: "Normalize enrollment targets by state population and age demographics.",
        structuralAction: "Implement needs-based resource allocation model.",
        theme: "operations",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 12,
        title: "Northeast State Coverage Gap",
        imageFile: "coverage_rates_by_state.png",
        question: "Why do NE states show persistently lower enrollment?",
        confidence: "Observed",
        observed: "Northeast states (Assam, Meghalaya, Mizoram, etc.) show 5–15% lower coverage than national average.",
        inferred: "Barriers: geography, language, documentation issues, cultural factors, or infrastructure neglect. National strategy may not be locally adapted.",
        impact: "Border and tribal regions at risk. Vulnerable populations excluded from services.",
        immediateAction: "Conduct regional barrier studies. Engage state governments.",
        structuralAction: "Design culturally and geographically adapted enrollment frameworks for NE.",
        theme: "inclusion",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 13,
        title: "Gender Distribution in Enrollments",
        imageFile: "age_groups_distribution_box_plot.png",
        question: "Why are male enrollments consistently higher than female?",
        confidence: "Observed",
        observed: "Male to female enrollment ratio is approximately 1.1:1. Ratio is smaller in children, larger in adults.",
        inferred: "Structural barriers: female mobility, documentation, decision-making authority. Gender gap reflects societal patterns.",
        impact: "Welfare program access is skewed by gender. Female exclusion limits targeting of benefits.",
        immediateAction: "Measure gender gap by state and age. Profile barriers.",
        structuralAction: "Expand women-only enrollment camps. Train female enrollment officers.",
        theme: "inclusion",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 14,
        title: "Gender Gap by State",
        imageFile: "demo_age_5_17_by_state.png",
        question: "Why do some states show larger gender gaps?",
        confidence: "Derived",
        observed: "Gender gaps vary significantly by state. Some states (TN, Kerala) show parity; others (Bihar, UP) show 15%+ gaps.",
        inferred: "State policies, education levels, and cultural factors influence female participation.",
        impact: "Gender-disaggregated policy may be needed state-by-state.",
        immediateAction: "Map state-level gender gap drivers.",
        structuralAction: "Co-design state-specific female enrollment strategies.",
        theme: "inclusion",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 15,
        title: "Enrollment Center Utilization Rate",
        imageFile: "coverage_rates_comparison.png",
        question: "Why are most centers underutilized outside January?",
        confidence: "Inferred",
        observed: "Center utilization data not explicitly published, but implied by seasonal volume spikes.",
        inferred: "If 50%+ of annual volume occurs in one month, average monthly utilization is <10%. January may reach 80–90%.",
        impact: "Fixed cost infrastructure is wasted 11 months per year. Staff leave jobs due to seasonal employment.",
        immediateAction: "Pilot alternative center uses: document services, biometric updates, service kiosks.",
        structuralAction: "Move to flexible staffing model. Reduce permanent center footprint.",
        theme: "operations",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 16,
        title: "Urban vs Rural Center Utilization",
        imageFile: "coverage_rates_violin_plot.png",
        question: "Why are urban centers more efficient?",
        confidence: "Inferred",
        observed: "Urban areas show higher demand per center. Rural areas show lower absolute volume per center.",
        inferred: "Rural centers may be essential for access but economically inefficient. Population density drives utilization, not demand.",
        impact: "Rural center consolidation could harm access. Mobile-first model may be more efficient.",
        immediateAction: "Audit urban vs. rural cost per enrollment.",
        structuralAction: "Shift rural strategy from fixed centers to mobile units.",
        theme: "operations",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 17,
        title: "Demographic Expected vs Actual Enrollment",
        imageFile: "enrollment_distribution_pie_chart.png",
        question: "Why do demographic forecasts fail so badly?",
        confidence: "Derived",
        observed: "UIDAI publishes enrollment targets based on Census demographic estimates. Actual enrollments often deviate 10–30%.",
        inferred: "Demographic models assume continuous demand proportional to population. But demand is lumpy (campaign-driven). Saturation changes demand patterns.",
        impact: "Budget planning is unreliable. Resource waste or shortfalls result.",
        immediateAction: "Switch to time-series forecasting. Use historical enrollment patterns.",
        structuralAction: "Abandon demographic-based targets. Adopt data-driven, state-adaptive forecasts.",
        theme: "quality",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 18,
        title: "State-wise Forecast Error",
        imageFile: "distribution_total_enrollments_by_state_histogram.png",
        question: "Why do some states deviate massively from expectations?",
        confidence: "Derived",
        observed: "Some states (e.g., TN) consistently exceed demographic targets; others (e.g., some NE states) fall short.",
        inferred: "Regional variation in adoption, infrastructure, and campaign effectiveness. One-size-fits-all forecasting fails.",
        impact: "State-level budgeting mismatch. Resource misallocation.",
        immediateAction: "Build state-specific forecast models.",
        structuralAction: "Implement adaptive forecasting based on 12-month rolling data.",
        theme: "quality",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 19,
        title: "Coverage Rates Exceeding 100%",
        imageFile: "outlier_detection_age_groups.png",
        question: "How can coverage exceed 100%?",
        confidence: "Observed",
        observed: "Some states report Aadhaar coverage >100% of Census population in age brackets.",
        inferred: "Data quality issue: duplicates, migration, Census undercounts, or misreported data.",
        impact: "Coverage claims are not credible. Public and policy trust is eroded.",
        immediateAction: "Pause all public coverage reporting until reconciliation is complete.",
        structuralAction: "Conduct Census-Aadhaar reconciliation. Publish reconciliation methodology.",
        theme: "quality",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 20,
        title: "Deduplication Trends",
        imageFile: "correlation_matrix_heatmap.png",
        question: "Why do duplicates continue to appear?",
        confidence: "Observed",
        observed: "UIDAI publishes deduplication numbers. Duplicates reappear in new enrollments.",
        inferred: "Incentive misalignment: enrollment officers paid per enrollment (not per unique record). Biometric matching is imperfect. No real-time prevention.",
        impact: "Duplicate records inflate coverage claims. Service delivery becomes confused.",
        immediateAction: "Implement real-time deduplication checks at enrollment time.",
        structuralAction: "Shift incentives from enrollment count to deduplication accuracy.",
        theme: "quality",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 21,
        title: "False Positives in Deduplication",
        imageFile: "cross_dataset_adult_age_metrics_radar.png",
        question: "Why are legitimate users flagged as duplicates?",
        confidence: "Inferred",
        observed: "Anecdotal reports of legitimate users flagged as duplicates. Appeals process is slow.",
        inferred: "Biometric match thresholds may be too strict. Demographic changes (age, weight, facial features) cause false positives.",
        impact: "False deduplication can exclude legitimate users. Appeals process is not public or timely.",
        immediateAction: "Conduct audit of deduplication appeals. Measure appeal approval rates.",
        structuralAction: "Create fast-track appeals process. Publish deduplication methodology.",
        theme: "quality",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 22,
        title: "Aadhaar-linked Services Usage",
        imageFile: "pairwise_relationship_age5_17_vs_bio.png",
        question: "Why does banking dominate Aadhaar authentications?",
        confidence: "Observed",
        observed: "Financial services (banking, tax, subsidies) account for >80% of Aadhaar authentications. Welfare and health are <10%.",
        inferred: "Regulatory requirements drive banking authentication. Welfare integration is lagging. Aadhaar is used as a financial ID first, identity system second.",
        impact: "Enrollment coercion: individuals forced to link Aadhaar to access services. Vulnerable populations excluded when authentication fails.",
        immediateAction: "Map service dependency on Aadhaar by state and sector.",
        structuralAction: "Develop offline-first alternatives for welfare delivery. Reduce mandatory linking.",
        theme: "operations",
        agegroup: ["18+"],
        campaign: "noncampaign"
    },
    {
        id: 23,
        title: "Service Denial Rates",
        imageFile: "ratio_biometrics_to_enrollments_5_17_scatter.png",
        question: "Why do authentication failures occur?",
        confidence: "Derived",
        observed: "UIDAI publishes authentication failure rates. Rates vary 5–15% by service and region.",
        inferred: "Failures are due to: poor biometric quality (especially in elderly, manual laborers, rural populations); technical issues; network failures.",
        impact: "Service denial disproportionately affects vulnerable populations. No alternative pathways to access.",
        immediateAction: "Disaggregate failure rates by demographic and failure reason.",
        structuralAction: "Strengthen offline alternatives. Create exception processes.",
        theme: "quality",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 24,
        title: "Enrollment-to-Biometric Completion Rate",
        imageFile: "overall_enrollment_funnel_by_age.png",
        question: "Why do some enrollments not complete biometrics?",
        confidence: "Observed",
        observed: "Not all enrollments result in completed biometric records. Completion rates vary 90–99% by region.",
        inferred: "Dropout is process-driven (incomplete visits) or user-driven (refusal). Varies by age and region.",
        impact: "Incomplete records cannot be used for service delivery. Wasteful biometric investment.",
        immediateAction: "Measure completion barriers by region and demographic.",
        structuralAction: "Simplify enrollment process. Require same-day completion.",
        theme: "enrollment",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 25,
        title: "Seasonal Infrastructure Stress",
        imageFile: "time_series_biometric_enrollments.png",
        question: "Why is infrastructure overloaded in January and idle otherwise?",
        confidence: "Inferred",
        observed: "Enrollment data shows extreme seasonality.",
        inferred: "Infrastructure was sized for peak demand (January campaigns). Off-season utilization is <10%. This is by design, not accident.",
        impact: "Long-term cost inefficiency. Staff burnout and turnover. Service quality drops under pressure.",
        immediateAction: "Measure staff turnover and cost per enrollment by month.",
        structuralAction: "Move to elastic capacity planning. Test permanent reduced staffing model.",
        theme: "operations",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 26,
        title: "Campaign vs Non-campaign Performance",
        imageFile: "bio_age_17_by_state.png",
        question: "Why are campaigns so disproportionately effective?",
        confidence: "Observed",
        observed: "Campaign months (especially January) show 10–50x higher enrollment volume than non-campaign months.",
        inferred: "Campaigns provide visibility, resources, and urgency. Non-campaign infrastructure is undersized. Regular operations cannot match campaign performance.",
        impact: "System is campaign-dependent. Populations without campaign access get excluded.",
        immediateAction: "Audit non-campaign enrollment pathways. Measure barriers.",
        structuralAction: "Institutionalize campaign learnings into regular operations.",
        theme: "operations",
        agegroup: ["all"],
        campaign: "campaign"
    },
    {
        id: 27,
        title: "Update Compliance by Age",
        imageFile: "demo_age_17_by_state.png",
        question: "Why do many children miss scheduled updates?",
        confidence: "Inferred",
        observed: "Not all children have current biometrics. Update compliance is not tracked as a metric.",
        inferred: "Updates are optional in practice. No enforcement or tracking. Compliance decays over time.",
        impact: "Child authentication accuracy decays. Service denial increases.",
        immediateAction: "Track update compliance as monthly KPI.",
        structuralAction: "Mandate updates at fixed ages. Enforce via school systems.",
        theme: "lifecycle",
        agegroup: ["5-17"],
        campaign: "campaign"
    },
    {
        id: 28,
        title: "Cost per Enrollment Over Time",
        imageFile: "pincode_level_enrollment_young_children_bubble.png",
        question: "Why is cost per enrollment rising?",
        confidence: "Derived",
        observed: "Inflation-adjusted cost per enrollment has increased 20–30% over past 5 years.",
        inferred: "Saturation effect: hard-to-reach populations have higher marginal cost. Underutilized infrastructure adds fixed costs. Staff costs rise.",
        impact: "Budget growth outpaces enrollment growth. System is becoming economically inefficient.",
        immediateAction: "Audit cost drivers (staff, infrastructure, systems).",
        structuralAction: "Reduce enrollment budgets. Reallocate to lifecycle and quality services.",
        theme: "operations",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 29,
        title: "Regional Infrastructure vs Coverage",
        imageFile: "demo_vs_bio_comparison_5_17.png",
        question: "Why does coverage correlate more with infrastructure than need?",
        confidence: "Inferred",
        observed: "States with more centers show higher coverage. Correlation is stronger than population-based expectation.",
        inferred: "Infrastructure placement is historical, not need-weighted. Underserved areas remain underserved.",
        impact: "Geography determines access, not demand. Equity is compromised.",
        immediateAction: "Map infrastructure need gap. Identify underserved regions.",
        structuralAction: "Redistribute infrastructure to high-need areas. Use mobile units.",
        theme: "inclusion",
        agegroup: ["all"],
        campaign: "noncampaign"
    },
    {
        id: 30,
        title: "Future Enrollment Projection (2026–2030)",
        imageFile: "monthly_trends_top_5_states_index_based.png",
        question: "Why do all scenarios show declining enrollments?",
        confidence: "Inferred",
        observed: "Trend data shows enrollment decline year-over-year.",
        inferred: "System has reached saturation. Remaining unenrolled populations are increasingly hard-to-reach. Growth scenarios are unrealistic.",
        impact: "UIDAI must accept maintenance mode. Long-term strategy must shift from growth to quality and lifecycle.",
        immediateAction: "Publish honest projection scenarios (including decline).",
        structuralAction: "Shift planning from growth to system health. Design post-saturation strategy.",
        theme: "enrollment",
        agegroup: ["all"],
        campaign: "noncampaign"
    }
];

// ============================================
// FILTERING LOGIC
// ============================================

let activeFilters = {
    theme: null,
    agegroup: null,
    campaign: null
};

// ============================================
// SIDEBAR TOGGLE FUNCTIONALITY
// ============================================

function initializeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');

    // Load sidebar state from localStorage
    const sidebarState = localStorage.getItem('sidebarState');
    if (sidebarState === 'collapsed') {
        sidebar.classList.add('collapsed');
    }

    // Toggle sidebar on button click
    sidebarToggle.addEventListener('click', function () {
        sidebar.classList.toggle('collapsed');

        // Save state to localStorage
        if (sidebar.classList.contains('collapsed')) {
            localStorage.setItem('sidebarState', 'collapsed');
        } else {
            localStorage.setItem('sidebarState', 'expanded');
        }
    });

    // Close sidebar on Escape key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !sidebar.classList.contains('collapsed')) {
            sidebar.classList.add('collapsed');
            localStorage.setItem('sidebarState', 'collapsed');
        }
    });

    // Close sidebar when clicking outside on mobile
    if (window.innerWidth <= 768) {
        document.addEventListener('click', function (e) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target) && !sidebar.classList.contains('collapsed')) {
                sidebar.classList.add('collapsed');
                localStorage.setItem('sidebarState', 'collapsed');
            }
        });
    }
}

function initializeGallery() {
    const container = document.getElementById('graphs-container');
    container.innerHTML = '';

    graphsData.forEach(graph => {
        const card = createGraphCard(graph);
        container.appendChild(card);
    });

    attachFilterListeners();
    
    // Initially show all graphs (no filters applied)
    activeFilters = {
        theme: null,
        agegroup: null,
        campaign: null
    };
    
    // Ensure the no results message is hidden initially
    const noResultsMessage = document.getElementById('no-results-message');
    if (noResultsMessage) {
        noResultsMessage.style.display = 'none';
    }
    
    applyFilters();
}

function createGraphCard(graph) {
    const card = document.createElement('div');
    card.className = 'graph-card';
    card.id = `graph-${graph.id}`;
    card.dataset.theme = graph.theme;
    card.dataset.agegroup = graph.agegroup.join(',');
    card.dataset.campaign = graph.campaign;

    card.innerHTML = `
        <div class="graph-question">${graph.question}</div>
        
        <div class="confidence-badge ${graph.confidence.toLowerCase()}">
            ${graph.confidence}
        </div>

        <div class="graph-section">
            <div class="graph-section-title">The Evidence</div>
            <div class="graph-image-container">
                <img src="graphs/${graph.imageFile}" alt="${graph.title}" class="graph-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22400%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22600%22 height=%22400%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-family=%22Arial%22 font-size=%2216%22 fill=%22%23999%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3E${graph.imageFile}%3C/text%3E%3C/svg%3E'">
                <p class="graph-caption">${graph.title}</p>
            </div>
        </div>

        <div class="graph-section">
            <div class="graph-subsection">
                <div class="graph-subsection-title">Observation:</div>
                <p class="graph-text">${graph.observed}</p>
            </div>
            <div class="graph-subsection">
                <div class="graph-subsection-title">Reason:</div>
                <p class="graph-text">${graph.inferred}</p>
            </div>
        </div>

        <div class="graph-section">
            <div class="graph-section-title">Impact:</div>
            <p class="graph-text">${graph.impact}</p>
        </div>

        <div class="graph-section">
            <div class="graph-section-title">Recommendation:</div>
            <div class="graph-subsection">
                <div class="graph-subsection-title">Immediate / Operational:</div>
                <p class="graph-text">${graph.immediateAction}</p>
            </div>
            <div class="graph-subsection">
                <div class="graph-subsection-title">Structural / Policy-level:</div>
                <p class="graph-text">${graph.structuralAction}</p>
            </div>
        </div>
    `;

    return card;
}

function attachFilterListeners() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const resetBtn = document.getElementById('reset-filters');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const filterType = this.dataset.filter;
            const filterValue = this.dataset.value;

            // Handle "All" option
            if (filterValue === 'all') {
                activeFilters[filterType] = null;
                // Remove active class from all buttons in this group
                document.querySelectorAll(`[data-filter="${filterType}"]`).forEach(b => {
                    b.classList.remove('active');
                });
                this.classList.add('active');
            } else {
                // Set active filter
                activeFilters[filterType] = filterValue;
                // Update button states
                document.querySelectorAll(`[data-filter="${filterType}"]`).forEach(b => {
                    b.classList.remove('active');
                });
                this.classList.add('active');
            }

            applyFilters();
        });
    });

    resetBtn.addEventListener('click', function () {
        activeFilters = {
            theme: null,
            agegroup: null,
            campaign: null
        };
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelectorAll('[data-value="all"]').forEach(btn => {
            btn.classList.add('active');
        });
        applyFilters();
    });

    // Also handle the clear filters button in the no results message
    const clearFiltersBtn = document.getElementById('clear-filters-btn');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', function () {
            activeFilters = {
                theme: null,
                agegroup: null,
                campaign: null
            };
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            document.querySelectorAll('[data-value="all"]').forEach(btn => {
                btn.classList.add('active');
            });
            applyFilters();
        });
    }

    // Set initial "All" buttons as active
    document.querySelectorAll('[data-value="all"]').forEach(btn => {
        btn.classList.add('active');
    });
}

function applyFilters() {
    const cards = document.querySelectorAll('.graph-card');

    // Create arrays for matching and non-matching cards
    const cardsToShow = [];
    const cardsToHide = [];

    cards.forEach(card => {
        let shouldShow = true;

        // Check theme filter
        if (activeFilters.theme) {
            if (card.dataset.theme !== activeFilters.theme) {
                shouldShow = false;
            }
        }

        // Check age group filter
        if (activeFilters.agegroup && shouldShow) {
            const agegroups = card.dataset.agegroup.split(',');
            if (!agegroups.includes(activeFilters.agegroup)) {
                shouldShow = false;
            }
        }

        // Check campaign filter
        if (activeFilters.campaign && shouldShow) {
            if (card.dataset.campaign !== activeFilters.campaign) {
                shouldShow = false;
            }
        }

        if (shouldShow) {
            cardsToShow.push(card);
        } else {
            cardsToHide.push(card);
        }
    });

    // Hide non-matching cards
    cardsToHide.forEach(card => {
        card.classList.add('fade-out');
        card.classList.remove('highlighted');

        // After fade-out animation, actually hide the card
        setTimeout(() => {
            card.classList.add('filtered-out');
            card.classList.remove('fade-out');
        }, 200);
    });

    // Show matching cards
    cardsToShow.forEach((card, index) => {
        card.classList.remove('filtered-out');
        card.classList.remove('fade-out');

        // Stagger the animation for a smooth effect
        setTimeout(() => {
            card.classList.add('highlighted');
        }, index * 50);
    });

    // Show or hide the no results message
    const noResultsMessage = document.getElementById('no-results-message');
    if (cardsToShow.length === 0 && (activeFilters.theme || activeFilters.agegroup || activeFilters.campaign)) {
        // No results found for current filter combination
        document.querySelector('.graphs-container').style.display = 'none';
        noResultsMessage.style.display = 'flex';
    } else {
        // Results are available or no filters are active
        document.querySelector('.graphs-container').style.display = 'block';
        noResultsMessage.style.display = 'none';
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initScrollAnimations() {
    const cards = document.querySelectorAll('.graph-card');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add a small delay based on index for stagger effect
                setTimeout(() => {
                    entry.target.classList.add('in-view');
                }, index * 50);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add scroll-animate class to all cards and observe them
    cards.forEach(card => {
        card.classList.add('scroll-animate');
        observer.observe(card);
    });
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    
    // Add event listener for theme toggle button
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
});

// ============================================
// INITIALIZE ON PAGE LOAD
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Initialize sidebar functionality
    initializeSidebar();

    // Initialize gallery
    initializeGallery();

    // Initialize scroll animations
    initScrollAnimations();

    // Smooth scroll for CTA button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector('#snapshot');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});
