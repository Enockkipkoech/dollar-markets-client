import React, { useEffect, useState } from "react";
import { Box, Popover, Skeleton } from "@mui/material";
import Image from "next/image";
import AddReactionIcon from "@mui/icons-material/AddReaction";
import { StatsCard } from "@/styles/sapp-styles/miniApp-styles";
import { FEEDS_REACTION, FETCH_FEED } from "@/queries/feeds";
import { useMutation, useQuery } from "@apollo/client";
import { useRouter } from "next/router";

interface Emoji {
  src: string;
  alt: string;
  reactionType: string;
}

interface FeedCardComponentProps {
  selectedCountry: string;
}

const FeedData = {
  Rwanda: [
    {
      photo: "https://taarifa.rw/wp-content/uploads/2024/10/IMG_1633-860x688.jpeg",
      title: "Equity Bank Rwanda and CII Launch India-Rwanda Trade Mission for Sustainable Growth",
      link: "https://taarifa.rw/equity-bank-rwanda-and-cii-launch-india-rwanda-trade-mission-for-sustainable-growth/",
      owner: "https://taarifa.rw/"
    },
    {
      photo: "https://taarifa.rw/wp-content/uploads/2024/10/IMG_1613-1-860x573.jpeg",
      title: "Rwanda to Receive $184.9 Million from IMF to Support Economic Reforms",
      link: "https://taarifa.rw/rwanda-to-receive-184-9-million-from-imf-to-support-economic-reforms/",
      owner: "https://taarifa.rw/"
    },
    {
      photo: "https://taarifa.rw/wp-content/uploads/2024/10/IMG_1455-860x606.webp",
      title: "Yellow Card Raises $33 Million in Series C Funding to Expand Stablecoin Services Across Africa",
      link: "https://taarifa.rw/yellow-card-raises-33-million-in-series-c-funding-to-expand-stablecoin-services-across-africa/",
      owner: "https://taarifa.rw/"
    },
    {
      photo: "https://taarifa.rw/wp-content/uploads/2024/10/IMG_1470.jpeg",
      title: "Shelter Afrique Development Bank (ShafDB) Wins Pan-African Development Bank Leadership Award",
      link: "https://taarifa.rw/shelter-afrique-development-bank-shafdb-wins-pan-african-development-bank-leadership-award/",
      owner: "https://taarifa.rw/"
    },
    {
      photo: "https://taarifa.rw/wp-content/uploads/2024/10/Screen-Shot-2024-10-15-at-5.12.38-PM-860x446.png",
      title: "BRICS Member States Urged to Drop The Dollar",
      link: "https://taarifa.rw/brics-member-states-urged-to-drop-the-dollar/",
      owner: "https://taarifa.rw/"
    },
    
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/10/Kagame_Biashara-700x375.jpg",
      title: "Kagame Advocates for Womens and Youths Role in Trade Development",
      link: "https://rwandadispatch.com/kagame-advocates-for-womens-and-youths-role-in-trade-development/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo: "https://rwandadispatch.com/wp-content/uploads/2021/11/BNR.jpg",
      title:
        "Fitch Affirms Rwanda at B+ with Stable Outlook: An In-Depth Analysis",
      link: "https://rwandadispatch.com/fitch-affirms-rwanda-at-b-with-stable-outlook-an-in-depth-analysis/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/10/IMG_1250-860x659.jpeg",
      title:
        "President Kagame Stresses Need to Remove Trade Barriers to Unlock Africas Economic Potential at Biashara Afrika 2024",
      link: "https://taarifa.rw/president-kagame-stresses-need-to-remove-trade-barriers-to-unlock-africas-economic-potential-at-biashara-afrika-2024/",
      owner: "https://taarifa.rw/"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/10/PM_World-Bank-700x375.jpg",
      title: "World Bank Strengthens Development Partnership with Rwanda",
      link: "https://rwandadispatch.com/world-bank-strengthens-development-partnership-with-rwanda/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo: "https://rwandadispatch.com/wp-content/uploads/2022/02/EU.jpg",
      title:
        "EU to Slash €2 Billion in Development Spending Low-Income Nations Most Affected",
      link: "https://rwandadispatch.com/eu-to-slash-e2-billion-in-development-spending-low-income-nations-most-affected/",
      owner: "https://rwandadispatch.com/"
    },

    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/10/PM_World-Bank-700x375.jpg",
      title: "World Bank Strengthens Development Partnership with Rwanda",
      link: "https://rwandadispatch.com/world-bank-strengthens-development-partnership-with-rwanda/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo: "https://rwandadispatch.com/wp-content/uploads/2022/02/EU.jpg",
      title:
        "EU to Slash €2 Billion in Development Spending, Low-Income Nations Most Affected",
      link: "https://rwandadispatch.com/eu-to-slash-e2-billion-in-development-spending-low-income-nations-most-affected/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/10/Ambassdor-Thorpe-700x375.jpg",
      title: "Rwanda-UK Relations Remain Strong Amid Migration Policy Shift",
      link: "https://rwandadispatch.com/rwanda-uk-relations-remain-strong-amid-migration-policy-shift/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/10/Kagame_Edgars-700x375.jpg",
      title: "Presidents Kagame and Rinkēvičs Explore New Partnerships",
      link: "https://rwandadispatch.com/presidents-kagame-and-rinkevics-explore-new-partnerships/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/10/Lab-photo-700x375.jpg",
      title:
        "Rwanda to Launch Marburg Vaccine Trials as U.S. Sends Experts Amid Deadly Outbreak",
      link: "https://rwandadispatch.com/rwanda-to-launch-marburg-vaccine-trials-as-u-s-sends-experts-amid-deadly-outbreak/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/10/Bus_delivery-700x375.jpg",
      title:
        "Rwanda Receives Electric Buses, A Major Leap Towards Sustainable Urban Transport",
      link: "https://rwandadispatch.com/rwanda-receives-electric-buses-a-major-leap-towards-sustainable-urban-transport/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/10/Marburg-700x375.jpg",
      title: "Rwanda Suspends School Visits Amid Marburg Outbreak",
      link: "https://rwandadispatch.com/rwanda-suspends-school-visits-amid-marburg-outbreak/",
      owner: "https://rwandadispatch.com/"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/09/Export_products-700x375.jpg",
      title: "Rwanda starts exporting goods through AfCFTA agreement",
      link: "https://rwandadispatch.com/rwanda-starts-exporting-goods-through-afcfta-agreement/",
      owner: "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/09/IMG_0994-860x574.jpeg",
      title: "Rwanda Leads African Efforts in Strengthening Data Governance",
      link: "https://taarifa.rw/rwanda-leads-african-efforts-in-strengthening-data-governance/",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/09/IMG_0896-860x574.jpeg",
      title:
        "Rwanda Showcases Investment Opportunities at Singapore Grand Prix Luncheon",
      link: "https://taarifa.rw/rwanda-showcases-investment-opportunities-at-singapore-grand-prix-luncheon/",
      owner: "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png"
    },
    {
      photo: "https://taarifa.rw/wp-content/uploads/2024/09/IMG_0980.jpeg",
      title: "Rwanda Gears Up for 20th Edition of Kwita Izina Ceremony",
      link: "https://taarifa.rw/rwanda-gears-up-for-20th-edition-of-kwita-izina-ceremony/",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/09/Screen-Shot-2024-09-27-at-2.02.45-PM-860x510.png",
      title: "AFDB Blacklists Rwanda’s Burhani Engineers Ltd. Over Fraud",
      link: "https://taarifa.rw/afdb-blacklists-rwandas-burhani-engineers-ltd-over-fraud/",
      owner: "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/09/Minecofin_on_-GDP-700x375.jpg",
      title: "Rwanda’s Economy Grows by 9.8% in Q2 2024",
      link: "https://rwandadispatch.com/rwandas-economy-grows-by-9-8-in-q2-2024/",
      owner: "Rwanda Dispatch",
      date: "17 September 2024"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/09/GSMA_group-700x375.jpg",
      title:
        "GSMA MWC Kigali 2024 to Focus on Connectivity for Africa’s Growth",
      link: "https://rwandadispatch.com/gsma-mwc-kigali-2024-to-focus-on-connectivity-for-africas-growth/",
      owner: "Rwanda Dispatch",
      date: "19 September 2024"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/09/RTFA-launch1-640x375.jpg",
      title:
        "Cross-Border Trade Project Launched to Eliminate Non-Tariff Barriers and Enhance Free Movement",
      link: "https://rwandadispatch.com/cross-border-trade-project-launched-to-eliminate-non-tariff-barriers-and-enhance-free-movement/",
      owner: "Rwanda Dispatch",
      date: "12 September 2024"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/09/GardensForHealth_CustomsCuisineBanner1-860x436.jpg",
      title:
        "Rwanda’s Inflation Eases as Urban Consumer Prices Rise by 5% in August 2024",
      link: "https://taarifa.rw/rwandas-inflation-eases-as-urban-consumer-prices-rise-by-5-in-august-2024/",
      owner: "Taarifa Rwanda",
      date: "10 September 2024"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/09/Kagame-and-Putin-SOChi-860x531.jpeg",
      title: "Rosatom Team Expected in Rwanda For Nuclear Science Center Plans",
      link: "https://taarifa.rw/rosatom-team-expected-in-rwanda-for-nuclear-science-center-plans/",
      owner: "Taarifa Rwanda",
      date: "19 September 2024"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/09/Screenshot_20240914_105330_Gallery-860x728.jpg",
      title:
        "I&M Bank Rwanda Announces Mastercard Card Upgrade to Enhance Customer Payment Experience",
      link: "https://taarifa.rw/im-bank-rwanda-announces-mastercard-card-upgrade-to-enhance-customer-payment-experience/",
      owner: "Taarifa Rwanda",
      date: "14 September 2024"
    },
    {
      photo:
        "https://cms.cnbcafrica.com/wp-content/uploads/2024/09/R5IFRXYGKRJAJJVUQVPJG5LLYI-scaled.jpg",
      title:
        "Singapore’s GenZero to Work with Rwanda on Carbon Offset Projects",
      link: "https://www.cnbcafrica.com/2024/singapores-genzero-to-work-with-rwanda-on-carbon-offset-projects/",
      owner: "CNBC Africa",
      date: "19 September 2024"
    },
    {
      photo:
        "https://cassette.sphdigital.com.sg/image/businesstimes/6a6e58550b5a48b5c07fd5f9e711c07285eb8500463c854cb008679cb240f401?w=1520&f=webp",
      title:
        "Temasek-backed Decarbonisation Platform to Explore Investing in Rwanda’s Carbon Projects",
      link: "https://www.businesstimes.com.sg/esg/temasek-backed-decarbonisation-platform-explore-investing-rwandas-carbon-projects/",
      owner: "Business Times",
      date: "19 September 2024"
    },
    {
      photo:
        "https://www.techafricanews.com/wp-content/uploads/2024/09/Luno-PR.jpg",
      title:
        "Luno’s Report Explores Crypto’s Role in Bridging Digital and Fiat Payments",
      link: "https://www.techafricanews.com/2024/09/18/lunos-report-explores-cryptos-role-in-bridging-digital-and-fiat-payments/",
      owner: "TechAfrica News",
      date: "18 September 2024"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "ICT: Rwanda Rolls Out Plan to Train One Million Coders",
      link: "https://www.newtimes.co.rw/article/20164/news/technology/ict-rwanda-rolls-out-plan-to-train-one-million-coders",
      owner: "The News Times",
      date: "16 September 2024"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/08/Kagame_Widodo-700x375.jpg",
      title:
        "Rwanda Gear Up for 2nd Indonesia-Africa Forum with President Kagame Leading Delegation",
      link: "https://rwandadispatch.com/rwanda-gear-up-for-2nd-indonesia-africa-forum-with-president-kagame-leading-delegation/",
      owner: "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/08/BRD-bond-700x375.jpg",
      title: "BRD Unveils Second Sustainability Bond to Fuel Rwanda’s Growth",
      link: "https://rwandadispatch.com/brd-unveils-second-sustainability-bond-to-fuel-rwandas-growth/",
      owner: "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png"
    },
    {
      photo:
        "https://rwandadispatch.com/wp-content/uploads/2024/08/Remittances-to-africa-700x375.jpg",
      title:
        "High Remittance Costs Challenge Sub-Saharan Africa’s Economic Growth",
      link: "https://rwandadispatch.com/high-remittance-costs-challenge-sub-saharan-africas-economic-growth/",
      owner: "https://rwandadispatch.com/wp-content/uploads/2022/07/logo-02.png"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/08/ddec98e4-c66f-4e0a-a994-fdfb307b1cd9-860x745.jpeg",
      title:
        "Rwanda Offers Low-Risk, High-Reward Investment Opportunities, Says Indian-Origin Business Leader",
      link: "https://taarifa.rw/rwanda-offers-low-risk-high-reward-investment-opportunities-says-indian-origin-business-leader/#google_vignette",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/08/drc-airline-860x435.jpeg",
      title: "Congo Airways Risks Losing License and IATA Approval",
      link: "https://taarifa.rw/congo-airways-risks-losing-license-and-iata-approval/",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/20/thumbs/1200x700/56922.jpg",
      title:
        "Africa’s inaugural AI summit brings 1000 global leaders to Kigali",
      link: "https://www.newtimes.co.rw/article/19367/news/technology/africas-inaugural-ai-summit-brings-1000-global-leaders-to-kigali",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/10/thumbs/1200x700/55906.jpg",
      title: "The impact of Rwanda’s youth tech entrepreneurs",
      link: "https://www.newtimes.co.rw/article/19080/news/technology/the-impact-of-rwandas-youth-tech-entrepreneurs",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/24/thumbs/1200x700/57336.jpg",
      title: "BRD returns to the market to raise Rwf30bn",
      link: "https://www.newtimes.co.rw/article/19499/news/business/brd-returns-to-the-market-to-raise-rwf30bn",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/28/thumbs/1200x700/57691.jpg",
      title: "Are mergers, acquisitions really weakening big banks’ grip?",
      link: "https://www.newtimes.co.rw/article/19593/news/business/are-mergers-acquisitions-really-weakening-big-banks-grip",
      owner: "https://www.newtimes.co.rw/theme_newtimes/images/logo1.png"
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/21/thumbs/1200x700/57070.jpg",
      title: "How Rwanda's coffee exports generated over $450m in six years",
      link: "https://www.newtimes.co.rw/article/19390/news/business/how-rwandas-coffee-exports-generated-over-450m-in-six-years",
      owner: "https://www.newtimes.co.rw/theme_newtimes/images/logo1.png"
    },
    {
      photo:
        "https://www.newtimes.co.rw/thenewtimes/uploads/images/2024/08/22/thumbs/1200x700/57139.jpg",
      title: "SP, Kabisa to roll out EV charging stations across Rwanda",
      link: "https://www.newtimes.co.rw/article/19420/news/business/sp-kabisa-to-roll-out-ev-charging-stations-across-rwanda",
      owner: "https://www.newtimes.co.rw/theme_newtimes/images/logo1.png"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/08/IMG_0489-860x454.jpeg",
      title:
        "Ampersand Secures US$21.5M in New Funding to Expand Electric Motorcycle Operations in East Africa",
      link: "https://taarifa.rw/ampersand-secures-us21-5m-in-new-funding-to-expand-electric-motorcycle-operations-in-east-africa/#google_vignette",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    },
    {
      photo:
        "https://taarifa.rw/wp-content/uploads/2024/08/Screen-Shot-2024-08-29-at-7.37.12-PM-860x326.png",
      title:
        "Rwanda Imports 40MW of Electricity From Uganda to Cut Diesel Dependency",
      link: "https://taarifa.rw/rwanda-imports-40mw-of-electricity-from-uganda-to-cut-diesel-dependency/",
      owner:
        "https://fr.taarifa.rw/wp-content/uploads/2024/03/Taarifa_logo_retina.png"
    }
  ],
  Kenya: [
    {
      photo: "https://cdn.tuko.co.ke/images/720/c2490f03c30740c7.webp?v=1",
      title: "Safaricom Urges Customers to Stay Alert for Time-To-Time Offers as It Celebrates 24 Years in Kenya",
      link: "https://www.tuko.co.ke/business-economy/566740-safaricom-urges-customers-stay-alert-time-time-offers-celebrates-24-years-kenya/",
      owner: "https://www.tuko.co.ke/"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/7fcf55663948fb68.webp?v=1",
      title: "Hundreds of Jobless Kenyans Flock KICC after Qatar Company Advertises Job Opportunities",
      link: "https://www.tuko.co.ke/business-economy/566748-hundreds-jobless-kenyans-flock-kicc-qatar-company-advertised-job-opportunities/",
      owner: "https://www.tuko.co.ke/"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/bd6cc1118a653503.webp?v=1",
      title: "KRA Integrates AI Solutions to Detect Tax Cheats, Enhance Revenue Collection",
      link: "https://www.tuko.co.ke/business-economy/technology/565361-kra-integrates-ai-solutions-detect-tax-cheats-enhance-revenue-collection/",
      owner: "https://www.tuko.co.ke/"
    },
    {
      photo: "https://kenyanwallstreet.com/wp-content/uploads/2024/03/bank-number-usa-bills-dollar-750x375.jpg",
      title: "Kenya’s Forex Reserves Increase on Central Bank Intervention",
      link: "https://kenyanwallstreet.com/kenyas-forex-reserves-increase-on-central-bank-intervention/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo: "https://kenyanwallstreet.com/wp-content/uploads/2024/10/GaAoc2jXcAAvXbi-750x375.jpeg",
      title: "Banks in Kenya Commit Sh 450 Billion to Support MSMEs",
      link: "https://kenyanwallstreet.com/banks-in-kenya-commit-sh-450-billion-to-support-msmes/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo: "https://kenyanwallstreet.com/wp-content/uploads/2024/02/Thugge.jpg",
      title: "CBK Unveils an Integrated Payments System for Inter-bank, Fintech Transactions",
      link: "https://kenyanwallstreet.com/cbk-unveils-an-integrated-payments-system-for-inter-bank-fintech-transactions/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo: "https://kenyanwallstreet.com/wp-content/uploads/2024/03/List-Of-All-Central-Bank-Of-Kenya-CBK-Branches-1200x900-1-750x375.webp",
      title: "Central Bank of Kenya Upgrades to Global Standard for Bulk Payments",
      link: "https://kenyanwallstreet.com/central-bank-of-kenya-upgrades-to-global-standard-for-bulk-payments/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo: "https://kenyanwallstreet.com/wp-content/uploads/2022/12/central-bank-of-Kenya.jpeg",
      title: "Investors Flood T-Bills Amid Interest Rate Cuts",
      link: "https://kenyanwallstreet.com/investors-flood-t-bills-amid-interest-rate-cuts/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo: "https://cms.eu-central-1.linodeobjects.com/image/2024/10/ICTai.png",
      title: "Investments in ICT key for economic growth — experts",
      link: "https://www.the-star.co.ke/kenya/2024-10-18-investments-in-ict-key-for-economic-growth-experts/",
      owner: "https://www.the-star.co.ke/"
    },
    
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2022/12/central-bank-of-Kenya.jpeg",
      title: "Investors Flood T-Bills Amid Interest Rate Cuts",
      link: "https://kenyanwallstreet.com/investors-flood-t-bills-amid-interest-rate-cuts/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/10/Screenshot-2024-10-09-at-11.29.38-750x375.png",
      title: "High Interest Rates Cripple Private Sector Credit Demand",
      link: "https://kenyanwallstreet.com/high-interest-rates-cripple-private-sector-credit-demand/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo:
        "https://cms.eu-central-1.linodeobjects.com/image/2024/10/unnamed%20(18).jpg",
      title: "More pain for Kenyans as debt servicing to hit Sh2.3tn in 2027",
      link: "https://www.the-star.co.ke/business/kenya/2024-10-07-more-pain-for-kenyans-as-debt-servicing-to-hit-sh23tn-in-2027",
      owner: "https://www.the-star.co.ke/"
    },
    {
      photo: "https://kenyanwallstreet.com/wp-content/uploads/2024/04/CBR.jpg",
      title: "Treasury Bills Rates Decline amid Looming Interest Rate Cuts",
      link: "https://kenyanwallstreet.com/treasury-bills-rates-decline-amid-looming-interest-rate-cuts/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/e0db423cc6c968d9.webp?v=1",
      title:
        "Kenya Market Leaders Urge Cryptocurrency Exchange Firms to Safeguard Against Fraud",
      link: "https://www.tuko.co.ke/business-economy/technology/564052-kenya-market-leaders-urge-cryptocurrency-exchange-firms-safeguard-fraud/",
      owner: "https://www.tuko.co.ke/"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/b132fa431afc1c92.webp?v=1",
      title:
        "TECNO Unveils AI-Powered Ecosystem for Smarter More Connected Africa",
      link: "https://www.tuko.co.ke/business-economy/technology/564206-tecno-unveils-ai-powered-ecosystem-a-smarter-connected-africa/",
      owner: "https://www.tuko.co.ke/"
    },

    {
      photo: "https://kenyanwallstreet.com/wp-content/uploads/2024/03/CBKS.png",
      title: "Markets Expect CBK to Cut Interest Rates Again",
      link: "https://kenyanwallstreet.com/markets-expect-cbk-to-further-cut-interest-rates/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/10/AFC-Eurobond-announcement-750x375.jpg",
      title:
        "African Finance Corporation Issues US$500mn Eurobond Listed on LSE",
      link: "https://kenyanwallstreet.com/african-finance-corporation-issues-us500mn-eurobond-listed-on-lse/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2022/02/grocery-food-kiosk.jpeg",
      title: "Kenya’s Inflation Eases to 3.6% in September",
      link: "https://kenyanwallstreet.com/kenyas-inflation-eases-to-3-6-in-september/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/10/Sky-Foods.jpeg",
      title:
        "Sky Foods Collapses, 7 years after Acquiring ‘Treetops’ Juice Brand",
      link: "https://kenyanwallstreet.com/sky-foods-collapses-7-years-after-acquiring-treetops-juice-brand/",
      owner: "https://kenyanwallstreet.com/"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/21be65f35f6e443c.webp?v=1",
      title:
        "Green Card Application Officially Opens: Requirements and Eligibility for 2026 Diversity Visa",
      link: "https://www.tuko.co.ke/business-economy/564391-green-card-application-officially-opens-requirements-eligibility-diversity-visa-program/",
      owner: "https://www.tuko.co.ke/"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/ef36581120cd6701.webp?v=1",
      title:
        "NSE Beats African Peers in Returns for Foreign Investors on Strong Shilling",
      link: "https://www.tuko.co.ke/business-economy/564412-nse-beats-african-peers-returns-foreign-investors-strong-shilling/",
      owner: "https://www.tuko.co.ke/"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/d81194fcd3d8b9f3.webp?v=1",
      title:
        "Safaricom vs Starlink: Telco Explains Why It Didn't Cut Internet Prices",
      link: "https://www.tuko.co.ke/business-economy/technology/564406-safaricom-starlink-telco-explains-didnt-cut-internet-prices/",
      owner: "https://www.tuko.co.ke/"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/l6Jk9kpTURBXy85MjQ4YmRhNmMzYWU0YWI5N2I5NDI4ZmIzMzYyNDk3OC5qcGeSlQMAzLrNF6DNDUqTBc0DFs0Brt4AAqEwBqExAA",
      title:
        "Kenya sets sights on becoming Africa's leading meetings, conferences destination",
      link: "https://www.pulselive.co.ke/business/domestic/kenya-sets-sights-on-becoming-africas-leading-mice-destination/v9l1pq1",
      owner:
        "https://ocdn.eu/pulscms-transforms/1/l6Jk9kpTURBXy85MjQ4YmRhNmMzYWU0YWI5N2I5NDI4ZmIzMzYyNDk3OC5qcGeSlQMAzLrNF6DNDUqTBc0DFs0Brt4AAqEwBqExAA"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/u-Dk9kqTURBXy8zNzkxNzcyOGE1ZDM5MTJjOWM5ZDdhMjBhYjZkZmNhOS5qcGVnkpUDAMyBzRAgzQkSkwXNAxbNAa7eAAKhMAahMQA",
      title:
        "Details of KICC, Kenya Airways partnership aimed at boosting tourism in Kenya",
      link: "https://www.pulselive.co.ke/business/domestic/kicc-kenya-airways-enter-partnership-to-boost-tourism-in-kenya/cfse959",
      owner:
        "https://ocdn.eu/pulscms-transforms/1/u-Dk9kqTURBXy8zNzkxNzcyOGE1ZDM5MTJjOWM5ZDdhMjBhYjZkZmNhOS5qcGVnkpUDAMyBzRAgzQkSkwXNAxbNAa7eAAKhMAahMQA"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/09/Untitled-750-x-375-px.png",
      title: "Safaricom Revives Talks with Starlink as Competition Heats Up",
      link: "https://kenyanwallstreet.com/safaricom-revives-talks-with-starlink-as-competition-heats-up/",
      owner:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/09/Untitled-750-x-375-px.png"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2023/06/BONDS.jpg",
      title: "Gov’t Seeks KSh 30bn from Reopened Bonds in October Sale",
      link: "https://kenyanwallstreet.com/gok-seeks-ksh-30bn-from-reopened-bonds-in-october-sale/",
      owner: "https://kenyanwallstreet.com/wp-content/uploads/2023/06/BONDS.jpg"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/08/meta-750x375.jpg",
      title:
        "Meta, Facebook, Can Be Sued in Kenya, Court Rules in Moderator Controversy",
      link: "https://kenyanwallstreet.com/meta-facebook-can-be-sued-in-kenya-court-rules-in-moderator-controversy/",
      owner:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/08/meta-750x375.jpg"
    },

    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/ofEk9kpTURBXy84YTkxMjYwNDExM2FkMzA1ZjMxNGJkMzc4NzUwZTIwYS5qcGeSlQMACc0Bucz4kwXNAxbNAa7eAAKhMAahMQA",
      title:
        "CBK introduces new rules for large bank transactions: How they’ll affect you",
      link: "https://www.pulselive.co.ke/business/domestic/cbk-introduces-new-rules-for-large-bank-transactions-how-theyll-affect-you/2n5e957",
      owner: "Pulse"
    },

    {
      photo:
        "https://citizentv.obs.af-south-1.myhuaweicloud.com/133450/conversions/JKIA%2C-og_image.webp",
      title:
        "US rights watchdog cites “a climate of fear” in Uganda oil development project",
      link: "https://citizen.digital/business/global-airport-operator-expressed-interest-kenyas-bid-but-hasnt-gotten-response-since-june-n349663",
      owner: "AP News"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/Wl4k9kpTURBXy9mZThlZjI2YTEyOTlhNDYzMmFkMDQ3Y2VmMjFmZGVhOS5wbmeSlQMAAM0EWM0CcZMFzQMWzQGu3gACoTAGoTEA",
      title: "Elon Musk celebrates Starlink's new milestone in Kenya",
      link: "https://www.pulselive.co.ke/business/domestic/elon-musk-celebrates-starlinks-new-milestone-in-kenya/4dek16k",
      owner: "Pulse"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/0852da0ce844a589.webp?v=1",
      title: "Rate cut could lift consumer spirits before US elections",
      link: "https://www.tuko.co.ke/business-economy/562781-rate-cut-lift-consumer-spirits-elections/",
      owner: "Tuko News"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/09/image-750x375.jpeg",
      title:
        "Nigerian Fintech Rise Finalizes Acquisition of Kenyan Startup Hisa",
      link: "https://kenyanwallstreet.com/nigerian-fintech-rise-finalizes-acquisition-of-kenyan-startup-hisa/",
      owner: "Kenyan Wallstreet"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2023/02/investment-portfolio-1024x685-1-750x375.webp",
      title:
        "Money Market Funds Dominate as Unit Trusts’ Assets Cross Ksh 250bn",
      link: "https://kenyanwallstreet.com/money-market-fund-unit-trusts-combined-assets-value-hits-ksh-250-bn/",
      owner: "Kenyan Wallstreet"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/09/Chpter-720x375.webp",
      title: "AI Startup Chpter. Raises US$1.2mn in Pre-seed Funding",
      link: "https://kenyanwallstreet.com/ai-startup-chpter-raises-us1-2mn-in-pre-seed-funding/",
      owner: "Kenyan Wallstreet"
    },
    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/03/List-Of-All-Central-Bank-Of-Kenya-CBK-Branches-1200x900-1-750x375.webp",
      title: "Kenya Seeks KSh 30bn in September Bond Auction",
      link: "https://kenyanwallstreet.com/kenya-seeks-ksh-30bn-in-september-bond-auction/",
      owner: "Kenyan Wallstreet"
    },

    {
      photo: "https://cdn.tuko.co.ke/images/720/28c1209b185de41a.webp?v=1",
      title:
        "Google AI for Health: Kenyan Firm Develops Voice Tool to Diagnose Mental Health",
      link: "https://www.tuko.co.ke/business-economy/technology/560719-google-ai-health-kenyan-firm-develops-voice-tool-diagnose-mental-health/",
      owner: "Tuko News"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/dcb26a7eb363d328.webp?v=1",
      title: "Elon Musk Takes on YouTube With X TV, Features and Usage",
      link: "https://www.tuko.co.ke/business-economy/technology/560881-elon-musk-takes-youtube-launching-x-tv-streaming/",
      owner: "Tuko News"
    },

    {
      photo: "https://cdn.tuko.co.ke/images/720/79a98c80d1923552.webp?v=1",
      title:
        "Kenyans React after Safaricom Writes to Govt to Regulate Elon Musk's Starlink Internet",
      link: "https://www.tuko.co.ke/business-economy/technology/559882-kenyans-react-safaricom-writes-govt-regulate-elon-musks-starlink-internet/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/720/e45c60514e963061.webp?v=1",
      title:
        "CBK Unveils KSh 14 Billion Banknote Printing Deal, Names the New Money Maker",
      link: "https://www.tuko.co.ke/business-economy/money/559512-cbk-unveils-ksh-14b-banknote-printing-deal-names-money-maker/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    },
    {
      photo: "https://cdn.tuko.co.ke/images/1120/dfb1cf11d27d36ee.jpeg?v=1",
      title:
        "NCBA Explains How Bank Made KSh 9.8 Billion Profit Despite Economic Challenges, Approves Dividends ",
      link: "https://www.tuko.co.ke/business-economy/capital-market/559584-ncba-bank-explains-how-ksh-98-billion-profit-economic-challenges/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    },

    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/1dsk9kpTURBXy9mYWRlY2Y0Nzg0OWZkMDE5NjhiZTdmZjY3MjgxY2M1Ny5wbmeSlQM4AM0DeM0B9JMFzQMWzQGu3gACoTAGoTEA",
      title:
        "Trends and predictions for coming years: What forex affiliate marketing has in store",
      link: "https://www.pulselive.co.ke/business/domestic/trends-and-predictions-for-coming-years-what-forex-affiliate-marketing-has-in-store/e2553rm",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/rzKk9kpTURBXy9iNDQ5YjYxMzRhYWUxYWY1ZjlhMjFjZGM2ZDJmMWNlMi5wbmeSlQMAA80EsM0Co5MFzQMWzQGu3gACoTAGoTEA",
      title: "Global economic factors influencing forex markets",
      link: "https://www.pulselive.co.ke/business/domestic/global-economic-factors-influencing-forex-markets/082enxt",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/Hu_k9kpTURBXy81MGZkYmVkZDk0NmJiYTBkMGNhOTgzOWVhZWNhOWU3My5wbmeSlQMAAM0DIM0BwpMFzQMWzQGu3gACoTAGoTEA",
      title:
        "Technical analysis modern methods and techniques in index trading",
      link: "https://www.pulselive.co.ke/business/domestic/technical-analysis-modern-methods-and-techniques-in-index-trading/3q9pq6l",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    },
    {
      photo:
        "https://i0.wp.com/techtrendske.co.ke/wp-content/uploads/2024/08/Workpay-CEOs-Paul-Kimani-and-Jackson-Kibigo.jpg?w=1200&ssl=1",
      title: "Workpay raises 5m funding to expand across africa",
      link: "https://techtrendske.co.ke/2024/08/26/workpay-raises-5m-funding-to-expand-across-africa/",
      owner:
        "https://techtrendske.co.ke/wp-content/uploads/2024/06/Asset-11mdpi.png"
    },

    {
      photo: "https://cdn.tuko.co.ke/images/720/811eea698b04dbf7.webp?v=1",
      title:
        "Kenyans remain confident repaying loans despite high cost of living",
      link: "https://www.tuko.co.ke/business-economy/technology/560232-kenyans-remain-confident-repaying-loans-high-cost-living-h1-2024-report/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    },

    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2024/08/NCBA-Bank-750x375.webp",
      title: "NCBA group post ksh 9.8 billion profit in 2024",
      link: "https://kenyanwallstreet.com/ncba-group-posts-ksh9-8-billion-profit-in-h1-2024/",
      owner:
        "https://kenyanwallstreet.com/wp-content/uploads/2018/04/The-Kenyan-Wall-Street-01-3.png"
    },

    {
      photo:
        "https://kenyanwallstreet.com/wp-content/uploads/2020/09/TikTok-1-750x375.png",
      title: "Tiktok appoints kenyan to regional safety advisory council",
      link: "https://kenyanwallstreet.com/tiktok-appoints-kenyan-to-regional-safety-advisory-council/",
      owner:
        "https://kenyanwallstreet.com/wp-content/uploads/2018/04/The-Kenyan-Wall-Street-01-3.png"
    },

    {
      photo: "https://cdn.tuko.co.ke/images/720/78973a686f21452f.webp?v=1",
      title:
        "IMF pulled down funding kenya after ruto withdrew finance bill 2024",
      link: "https://www.tuko.co.ke/business-economy/560163-imf-pulled-funding-kenya-ruto-withdrew-finance-bill-2024-ambassador-says/",
      owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    },
    {
      photo:
        "https://i0.wp.com/www.kbc.co.ke/wp-content/uploads/2024/08/Tumatap.jpeg?resize=640%2C426&ssl=1",
      title:
        "Interswitch partners with elie tech to unveil contactless payment for kenyan msmes",
      link: "https://www.kbc.co.ke/interswitch-partners-with-elie-tech-to-unveil-contactless-payment-for-kenyan-msmes/",
      owner:
        "https://www.kbc.co.ke/wp-content/uploads/2023/07/KBC-LOGO-2-300x93-1.png"
    },
    {
      photo:
        "https://i0.wp.com/www.kbc.co.ke/wp-content/uploads/2024/08/PHOTO-3-scaled.jpg?resize=640%2C439&ssl=1",
      title:
        "Sama ai partners with nairobi university to advance Gen AI skills",
      link: "https://www.kbc.co.ke/sama-ai-partners-with-nairobi-university-to-advance-gen-ai-skills/",
      owner:
        "https://www.kbc.co.ke/wp-content/uploads/2023/07/KBC-LOGO-2-300x93-1.png"
    }
  ],
  Burundi: [
    {
      photo: "https://www.burunditimes.com/wp-content/uploads/2024/10/IMG_7036-696x522.jpg",
      title: "Burundi’s inflation rate projected to soar again",
      link: "https://www.burunditimes.com/burundis-inflation-rate-projected-to-soar-again/",
      owner: "https://www.burunditimes.com/"
    },
    {
      photo: "https://www.burunditimes.com/wp-content/uploads/2024/10/img_6986-1-696x464.jpg",
      title: "120 Million Girls Out of School: A Call to Action on International Day of the Girl",
      link: "https://www.burunditimes.com/120-million-girls-out-of-school-a-call-to-action-on-international-day-of-the-girl/",
      owner: "https://www.burunditimes.com/"
    },
    
    {
      photo:
        "https://www.burunditimes.com/wp-content/uploads/2024/05/BB5D1F54-A99F-4C11-811C-7329650936F1-696x696.jpeg",
      title:
        "Burundi Prepares for 2025 Elections as Citizens Encouraged to Contribute",
      link: "https://www.burunditimes.com/burundi-prepares-for-2025-elections-as-citizens-encouraged-to-contribute/",
      owner: "https://www.burunditimes.com/"
    },
    {
      photo:
        "https://africacdc.org/wp-content/uploads/2024/10/Image-2024-10-07-at-11.30.07_1f5a2daa-1024x478.jpg",
      title:
        "Africa CDC Strengthens Laboratory Capacity for Mpox and Other Outbreaks in Burundi",
      link: "https://allafrica.com/stories/202410110014.html",
      owner: "https://allafrica.com/"
    },
    {
      photo:
        "https://www.hrw.org/sites/default/files/styles/embed_xxl/public/media_2024/04/202404un_switzerland_human_rights_council.jpg?itok=LNweeaoR",
      title:
        "Burundi: UN Recognizes Need for Continued Scrutiny of Burundis Rights Crisis",
      link: "https://allafrica.com/stories/202410110015.html",
      owner: "https://allafrica.com/"
    },
    {
      photo:
        "https://www.afdb.org/sites/default/files/ss-burundi-rusumo-fall-1500-en.jpg",
      title:
        "Electricity from the Rusumo Falls power station, built with support from the African Development Bank, is saving the lives of hospital patients and premature babies",
      link: "https://www.afdb.org/en/success-stories/burundi-electricity-rusumo-falls-power-station-built-support-african-development-bank-saving-lives-hospital-patients-and-premature-babies-74573",
      owner: "https://www.afdb.org/"
    },
    {
      photo:
        "https://www.burunditimes.com/wp-content/uploads/2024/09/img_6707-1068x712.jpg",
      title:
        "Burundi Strengthens Healthcare Response Amid Marburg Virus Threat from Rwanda",
      link: "https://www.burunditimes.com/burundi-strengthens-healthcare-response-amid-marburg-virus-threat-from-rwanda/",
      owner: "https://www.burunditimes.com/"
    },
    {
      photo:
        "https://www.iwacu-burundi.org/wp-content/uploads/2024/09/publi-BAD.jpg",
      title:
        "60 years of the AfDB: Burundi celebrates a transformative partnership for development",
      link: "https://www.iwacu-burundi.org/60-ans-de-la-bad-le-burundi-celebre-un-partenariat-transformateur-pour-le-developpement/",
      owner: "https://www.iwacu-burundi.org/"
    },

    {
      photo:
        "https://media.istockphoto.com/id/2101393696/photo/satellites-enabling-global-telecommunication-and-high-speed-internet.jpg?b=1&s=612x612&w=0&k=20&c=laWEsJF15GBwB2V0Q62DculxG3KQpJHlOyBa7ab0eR4=",
      title: "Kenya: Starlink to Expand to Uganda, Kenya, and Burundi",
      link: "https://allafrica.com/stories/20240905014.htl",
      owner: "Allafrica",
      date: "5 September 2024"
    },
    {
      photo:
        "https://www.burunditimes.com/wp-content/uploads/2024/09/img_6372-696x696.jpg",
      title: "Burundi Embraces Digital Trade to Realize AfCFTA",
      link: "https://www.burunditimes.com/burundi-embraces-digital-trade-to-realize-afcfta/",
      owner: "Burundi Times",
      date: "6 September 2024"
    },
    {
      photo:
        "https://www.burunditimes.com/wp-content/uploads/2024/09/img_6422-1-696x487.jpg",
      title: "EAC Calls for Tech-Driven Cross-Border Payment System",
      link: "https://www.burunditimes.com/eac-calls-for-tech-driven-cross-border-payment-system/",
      owner: "Burundi Times",
      date: "12 September 2024"
    },
    {
      photo:
        "https://www.burunditimes.com/wp-content/uploads/2024/09/img_6363-1-1-696x529.jpg",
      title: "Kenya Frees 19 Burundians",
      link: "https://www.burunditimes.com/kenya-frees-19-burundians/",
      owner: "Burundi Times",
      date: "5 September 2024"
    },
    {
      photo:
        "https://www.capitalfm.co.ke/business/files/2024/09/IMG-20240910-WA0070-e1726576058661.jpg",
      title: "ATIDI Donates $40,000 for Construction of Classrooms in Burundi",
      link: "https://www.capitalfm.co.ke/business/2024/09/atidi-donates-40000-for-construction-of-classrooms-in-burundi/",
      owner: "Capital Business",
      date: "16 September 2024"
    },
    {
      photo:
        "https://www.chinadailyhk.com/upload/main/image/2024/09/20/fedcae92873fd87f5ca51e322bdca8f1.jpg",
      title:
        "Burundi, China Sign Deal on Constructing Foreign Affairs Ministry Building",
      link: "https://www.chinadailyhk.com/hk/article/593399",
      owner: "China Daily",
      date: "20 September 2024"
    },
    {
      photo:
        "https://serrarigroup.com/wp-content/uploads/2024/09/IMG-20240530-WA0029-1900x1069_c.webp",
      title:
        "Fuel Queues End in Burundi, but Supplies Remain Low: A Temporary Relief Amid Long-Term Uncertainty",
      link: "https://serrarigroup.com/fuel-queues-end-in-burundi-but-supplies-remain-low-a-temporary-relief-amid-long-term-uncertainty/",
      owner: "Serrari",
      date: "20 September 2024"
    },
    {
      photo:
        "https://www.africaintelligence.com/utils/imageresize?x=800&web=1&file64=QUlcUGhvdG9zXEFJLTE3LTA5LTI0LVJUTkIuanBn",
      title: "Burundi State Keeps Tight Grip on News Media",
      link: "https://www.africaintelligence.com/eastern-africa-and-the-horn/2024/09/17/state-keeps-tight-grip-on-news-media,110306796-art",
      owner: "Africa Intelligence",
      date: "20 September 2024"
    },
    {
      photo:
        "https://www.amnestyusa.org/wp-content/themes/amnestyusa/assets/images/logo.svg",
      title:
        "Urgent Action: JAILED DOCTOR NEEDS URGENT MEDICAL CARE (Burundi 82.24)",
      link: "https://www.amnestyusa.org/urgent-actions/urgent-action-jailed-doctor-needs-urgent-medical-care-burundi-82-24/",
      owner: "Amnesty USA",
      date: "18 September 2024"
    },
    {
      photo:
        "https://www.un.org/sites/un2.un.org/files/styles/large-article-image-style-16-9/public/field/image/2024/09/panoramic_overview_of_the_rural_gitega_province_in_burundi.jpeg",
      title: "From Farm to Forex: Insights from Trade Legacy Burundi",
      link: "https://www.un.org/en/landlocked/think-pieces/farm-forex-insights-trade-legacy-burundi",
      owner: "United Nations",
      date: "16 September 2024"
    },
    {
      photo:
        "https://www.reuters.com/resizer/v2/7XEVSD6CXBPCPNFYAVI6BCLJOY.jpg?auth=faa634784c780d9da821b01b109e73231e9201d63b9f3305cdf80bd86e463c4e&width=960",
      title: "Burundi forecast steep rise spending next fiscal year ",
      link: "https://www.reuters.com/markets/burundi-forecasts-steep-rise-spending-next-fiscal-year-2023-06-12/",
      owner: "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png"
    },
    {
      photo:
        "https://images.pexels.com/photos/4734933/pexels-photo-4734933.jpeg?auto=compress&cs=tinysrgb&w=600",
      title: "Unicef seeks  16 mln for mpox response in africa",
      link: "https://www.macaubusiness.com/unicef-seeks-16-5-mln-usd-for-mpox-response-in-africa/",
      owner: "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png"
    },
    {
      photo:
        "https://i0.wp.com/disruptafrica.com/wp-content/uploads/2024/07/NALA.jpg?resize=768%2C419&ssl=1",
      title:
        "Tanzania-founded fintech NALA raises $40m to build cross-border payments for emerging markets",
      link: "https://disruptafrica.com/2024/07/11/tanzania-founded-fintech-nala-raises-40m-to-build-cross-border-payments-for-emerging-markets/",
      owner: "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title:
        "Small business owners forced to pay ‘protection fees’ to ply their trade — and save their lives",
      link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF4Df-c3TFpgtuQSHPCneZapq2zx8y__ZXQw&s",
      owner:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1489410342162-b4b300a0bb15?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "FinTech startups in Burundi",
      link: "https://tracxn.com/d/explore/fintech-startups-in-burundi/__MBOfHLy3hsNwnlfba68s0Vxljj3MvroyFWkA9PFSaPo/companies#:~:text=FinTech%20startups%20in%20Burundi,-Last%20updated%3A%20August&text=There%20are%2011%20FinTech%20startups,%2C%20Muhecash%2C%20E%2DFaranga.",
      owner: "https://cdn.tracxn.com/images/static/tracxn-logo-full-100x22.svg"
    },
    {
      photo:
        "https://thefintechtimes.com/wp-content/uploads/2022/08/iStock-514651873.jpg",
      title:
        "Burundi: Fintech Landscape and Potential In The World’s Poorest Country",
      link: "https://thefintechtimes.com/burundi-fintech-landscape-and-potential-in-the-worlds-poorest-country/#:~:text=Compared%20to%20much%20of%20the,well%20as%20mobile%20money%20generally.",
      owner:
        "https://thefintechtimes.com/wp-content/uploads/2018/07/white-on-white.svg"
    },
    {
      photo:
        "https://static.zawya.com/view/acePublic/alias/contentid/ZjhhOTdhOWUtOTc4MC00/0/afp_36ev8dj-jpg.webp?f=3%3A2&q=0.75&w=1080",
      title: "Africa: 193 Burundians hospitalised with Mpox",
      link: "https://www.zawya.com/en/business/healthcare/africa-193-burundians-hospitalised-with-mpox-ukidrbhi",
      owner: "https://images.app.goo.gl/qQ539daut47YETo88"
    },
    {
      photo:
        "https://www.counterpart.org/wp-content/uploads/2023/07/Business-Plan-competition-Nyamurenza-March-2022.jpg",
      title:
        "Engaging Burundian youth in peacebuilding training and economic opportunities",
      link: "https://www.counterpart.org/project/turi-kumwe-we-are-together/",
      owner:
        "https://www.counterpart.org/wp-content/uploads/2023/07/ci-460x134.png"
    },
    {
      photo:
        "https://www.travelandtourworld.com/wp-content/uploads/2024/08/5edb9bee-38ec-4df7-9dbf-df3b0687.jpg",
      title:
        "Burundi is Surging The Travel Industry with Visa-Free entry to 50 countries including Barbados, Cambodia, Dominica & Sri Lanka",
      link: "https://www.travelandtourworld.com/news/article/burundi-is-surging-the-travel-industry-with-visa-free-entry-to-50-countries-including-barbados-cambodia-dominica-sri-lanka/",
      owner:
        "https://www.travelandtourworld.com/wp-content/themes/TTW.v3.0/images/TTW-Logo.svg"
    },
    {
      photo:
        "https://fundsforngosmedia.s3.amazonaws.com/wp-content/uploads/2023/04/19051916/Dollar-4.jpg",
      title: "September Upcoming Grants",
      link: "https://www2.fundsforngos.org/tag/burundi/",
      owner:
        "https://webinars.fundsforngospremium.com/wp-content/uploads/2024/01/fundsforngos-logo_premium-1.jpg"
    }
  ],
  Tanzania: [
    {
      photo: "https://www.ippmedia.com/storage/post-feature-images/01JATHMD0B8F75R0DRG0RK352W.webp",
      title: "Afreximbank to double funding for Africa's creative industries",
      link: "https://www.ippmedia.com/the-guardian/business/read/afreximbank-to-double-funding-for-africas-creative-industries-2024-10-22-194046",
      owner: "https://www.ippmedia.com/"
    },
    {
      photo: "https://www.tanzaniainvest.com/wp-content/uploads/2024/10/Tanzania-Investment-Centre-Projects-Partnerships.webp",
      title: "Tanzania Invites Submission of Investment Projects Seeking Partnerships",
      link: "https://www.tanzaniainvest.com/finance/tic-investment-projects-partnership-submission",
      owner: "https://www.tanzaniainvest.com/"
    },
    {
      photo: "https://www.tanzaniainvest.com/wp-content/uploads/2024/07/DSE-Dar-es-Salaam-Stock-Exchange-TanzaniaInvest-logo-2024-2.png",
      title: "Dar es Salaam Stock Exchange Report – Week 41, 2024: Turnover Up by 131%, SWIS Rises 9.09%",
      link: "https://www.tanzaniainvest.com/finance/capitalmarkets/dse-report-week-41-2024",
      owner: "https://www.tanzaniainvest.com/"
    },
    {
      photo: "https://www.tanzaniainvest.com/wp-content/uploads/2024/10/Gold-Bars.webp",
      title: "Bank of Tanzania Launches Domestic Gold Purchase Program with Lower Royalties and Zero VAT",
      link: "https://www.tanzaniainvest.com/mining/bot-domestic-gold-purchase-program",
      owner: "https://www.tanzaniainvest.com/"
    }
,    
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J9TM4PK9M5MEEAQJFBZ2RJRB.webp",
      title:
        "EA leaders experts call for strategic approach to integrate energy trade",
      link: "https://www.ippmedia.com/the-guardian/business/read/ea-leaders-experts-call-for-strategic-approach-to-integrate-energy-trade-2024-10-10-100855",
      owner: "https://www.ippmedia.com/"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J9TKRV64N83E2GKNCMJ7KTFV.webp",
      title: "Farmers to benefit from IFC trade financing facility",
      link: "https://www.ippmedia.com/the-guardian/business/read/farmers-to-benefit-from-ifc-trade-financing-facility-2024-10-10-100227",
      owner: "https://www.ippmedia.com/"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J9KMCQ78VEY1HXTWRMRXZYSS.webp",
      title: "How to use cybersecurity to promote economic growth",
      link: "https://www.ippmedia.com/the-guardian/business/read/how-to-use-cybersecurity-to-promote-economic-growth-2024-10-07-165837",
      owner: "https://www.ippmedia.com/"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J9GYKJSH5P977GNKF2EPQ5BZ.webp",
      title: "BoT injects 1.1trn to improve banking liquidity",
      link: "https://www.ippmedia.com/the-guardian/business/read/bot-injects-11trn-to-improve-banking-liquidity-2024-10-06-155924",
      owner: "https://www.ippmedia.com/"
    },
    {
      photo:
        "https://c76c7bbc41.mjedge.net/wp-content/uploads/tc/2024/04/bank-of-tanzania.jpeg",
      title:
        "Sh29.4 trillion target in sight as TRA kicks off with impressive Q1",
      link: "https://www.thecitizen.co.tz/tanzania/news/national/sh29-4-trillion-target-in-sight-as-tra-kicks-off-with-impressive-q1-4783434",
      owner: "https://www.thecitizen.co.tz/"
    },

    {
      photo:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/07/DSE-Dar-es-Salaam-Stock-Exchange-TanzaniaInvest-logo-2024-2.png",
      title:
        "Dar es Salaam Stock Exchange Report – Week 39, 2024: Turnover Nearly Doubles, TCCL Rises by 10%",
      link: "https://www.tanzaniainvest.com/finance/capitalmarkets/dse-report-week-39-2024",
      owner: "https://www.tanzaniainvest.com/"
    },
    {
      photo:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/10/World-Tourism-Barometer-Report-Tanzania.webp",
      title:
        "Tanzania Leads in Tourist Arrivals Growth in Africa In January-July 2024 With +49%",
      link: "https://www.tanzaniainvest.com/tourism/world-tourism-barometer-report-tourism-arrivals-january-july-2024",
      owner: "https://www.tanzaniainvest.com/"
    },
    {
      photo:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/10/EAC-EU-digital-transformation-workshop-launch-group-photo-2.webp",
      title:
        "EAC and EU Launch Workshop to Propel Digital Transformation in East Africa and Tanzania",
      link: "https://www.tanzaniainvest.com/economy/eac-eu-launch-digital-transformation-workshop",
      owner: "https://www.tanzaniainvest.com/"
    },
    {
      photo:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/10/Press-conference-for-oil-and-gas-onshore-blocks-webp.webp",
      title:
        "Zanzibar Launches Two New Onshore Blocks for Oil And Gas Exploration",
      link: "https://www.tanzaniainvest.com/energy/zanzibar-oil-gas-new-onshore-exploration-blocks",
      owner: "https://www.tanzaniainvest.com/"
    },
    {
      photo:
        "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQ49_jQYf4rzFJkR1PwPbytG57_MfymLvZT6qhjtT00PcTqiT2y",
      title: "Chinese Centre to Boost Tanzanian Trade",
      link: "https://www.thecitizen.co.tz/tanzania/business/tanzania-s-mahenge-graphite-project-secures-179-million-financing-boost-4764890",
      owner: "https://www.thecitizen.co.tz/"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J8QWN7A6SHS462C66NCGZ816.webp",
      title: "US slates $44.1m for democracy oversight",
      link: "https://www.ippmedia.com/the-guardian/news/local-news/read/us-slates-441m-for-democracy-oversight-2024-09-26-222420",
      owner:
        "https://www.ippmedia.com/storage/post-feature-images/01J8QWN7A6SHS462C66NCGZ816.webp"
    },
    {
      photo:
        "https://s.yimg.com/ny/api/res/1.2/Wu9jEW5PPa1Dxcwb3ILKsA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTcwNTtoPTQ3MTtjZj13ZWJw/https://media.zenfs.com/en/prnewswire.com/20e3b6d757505189fa5e3b28bc2788cb",
      title: "Bank of Tanzania moves to rein in digital lenders",
      link: "https://www.thecitizen.co.tz/tanzania/business/bank-of-tanzania-moves-to-rein-in-digital-lenders-4775828",
      owner:
        "https://cdn08.allafrica.com/download/pic/main/main/csiid/00360461:869b16e2be2df5917ea092739d15d21f:arc614x376:w735:us1.jpg"
    },
    {
      photo:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/09/DCF-CITI-CRDB-Loan-Tanzania-SMEs.png",
      title:
        "DFC and Citi Announce $330 Million Loan for Tanzania’s SMEs via CRDB Bank",
      link: "https://www.tanzaniainvest.com/finance/banking/dfc-citi-crdb-330-million-loan-smes",
      owner:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/09/DCF-CITI-CRDB-Loan-Tanzania-SMEs.png"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J7X896QT45Q5SERZD61E96VP.webp",
      title: "The future of digital assets in Tanzania",
      link: "https://www.ippmedia.com/the-guardian/business/read/the-future-of-digital-assets-in-tanzania-2024-09-16-140800",
      owner: "IPP Media"
    },
    {
      photo:
        "https://img.etimg.com/thumb/msid-113451286,width-300,height-225,imgsize-21198,resizemode-75/c-r-paatil.jpg",
      title:
        "India holds meetings with Tanzania, Zimbabwe to bolster collaboration in water resource management",
      link: "https://economictimes.indiatimes.com/news/india/india-holds-meetings-with-tanzania-zimbabwe-to-bolster-collaboration-in-water-resource-management/articleshow/113450926.cms",
      owner: "The Economic Times"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1533769252059-cc784394fce5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JhcGhpdGV8ZW58MHx8MHx8fDA%3D",
      title:
        "Tanzania’s Mahenge Graphite Project secures $179 million financing boost",
      link: "https://www.thecitizen.co.tz/tanzania/business/tanzania-s-mahenge-graphite-project-secures-179-million-financing-boost-4764890",
      owner: "The Citizen Tz"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1681735342773-d452708e87e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dGVsZWNvbXxlbnwwfHwwfHx8MA%3D%3D",
      title: "Vodacom raises dividend after Sh53.4 billion profit",
      link: "https://www.thecitizen.co.tz/tanzania/business/vodacom-raises-dividend-after-sh53-4-billion-profit-4759274",
      owner: "The Citizen Tz"
    },
    {
      photo:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/09/Orbit-INUKA-fund-Tanzania-launch.png",
      title:
        "Tanzania Launches INUKA Collective Investment Scheme With Regional Reach",
      link: "https://www.tanzaniainvest.com/finance/capitalmarkets/inuka-fund-launch",
      owner: "TanzaniaInvest"
    },
    {
      photo:
        "https://www.techinafrica.com/wp-content/uploads/2024/09/x-header-20230728-shutterstock-scaled-1-1152x648.jpg",
      title: "Tanzania Inputs Twitter Ban Due To Rising Political Tensions",
      link: "https://www.techinafrica.com/tanzania-restricts-access-to-x-platform-amid-political-tensions/",
      owner: "Tech In Africa"
    },
    {
      photo:
        "https://i0.wp.com/bitcoinke.io/wp-content/uploads/2022/08/Tanzania-on-African-Map-Website-Thumbnail.jpg?w=1280&ssl=1",
      title: "Bank of Tanzania Launches the Fintech Regulatory Sandbox",
      link: "https://bitcoinke.io/2024/09/bank-of-tanzania-launches-fintech-regulatory-sandbox/",
      owner: "BitKE"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1550114711-8daf8fec534e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VVMlMjBkcml2ZW4lMjBMb2JpdG8lMjBDb3JyaWRvciUyMHByb2plY3R8ZW58MHx8MHx8fDA%3D",
      title:
        "Tanzania poised to play key role in US-driven Lobito Corridor project",
      link: "https://www.thecitizen.co.tz/tanzania/news/national/tanzania-poised-to-play-key-role-in-us-driven-lobito-corridor-project-4748712",
      owner: "The Citizen Tanzania"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1662278341748-989f9c0ed0f2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmVzY3VlJTIwY2VudGVyfGVufDB8fDB8fHwy",
      title: "$1 billion Tazara rehabilitation closer to reality",
      link: "https://www.thecitizen.co.tz/tanzania/news/national/-1-billion-tazara-rehabilitation-closer-to-reality-4750018",
      owner: "The Citizen Tanzania"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1523848309072-c199db53f137?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWluaW5nfGVufDB8fDB8fHwy",
      title:
        "US taps Tanzania for infrastructure plan in battle with China for minerals",
      link: "https://www.thecitizen.co.tz/tanzania/news/business/us-taps-tanzania-for-infrastructure-plan-in-battle-with-china-for-minerals-4744214",
      owner: "The Citizen Tanzania"
    },
    {
      photo:
        "https://images.unsplash.com/photo-1593672755342-741a7f868732?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZG9sbGFyc3xlbnwwfHwwfHx8Mg%3D%3D",
      title:
        "India targets Tanzania, Kenya in renewed plan to double trade with Africa to $200 billion by 2030",
      link: "https://www.thecitizen.co.tz/tanzania/news/business/india-targets-tanzania-kenya-in-renewed-plan-to-double-trade-with-africa-to-200-billion-by-2030-4746620",
      owner: "The Citizen Tanzania"
    },
    {
      photo:
        "https://bolt.eu/static/60ae8921d9b84c0f5c5457cf2bff74f3/b17a4/hero.webp",
      title: "Bolt diversifies into courier delivery services in Tanzania",
      link: "https://www.thecitizen.co.tz/tanzania/news/business/bolt-diversifies-into-courier-delivery-services-in-tanzania-4747376",
      owner: "The Citizen Tanzania"
    },
    {
      photo:
        "https://media.istockphoto.com/id/664595972/photo/tanzanian-flag-with-lot-of-coins-isolated-on-black-background.jpg?b=1&s=612x612&w=0&k=20&c=mtVKbabwkhqq6wQPCUhKR16Od2U0Y1UuzwLY3pwv1hA=",
      title:
        "Tanzania Investment Centre registers 409 investment projects, eyes $8.5 billion in 2024",
      link: "https://www.thecitizen.co.tz/tanzania/news/business/tanzania-investment-centre-registers-409-investment-projects-eyes-8-5-billion-in-2024-4729966",
      owner: "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J5XJQZ4F9ZTW7EFWFKA723SN.webp",
      title: "China, Tanzania experts scanning blue economy",
      link: "https://www.ippmedia.com/the-guardian/news/local-news/read/china-tanzania-experts-scanning-blue-economy-2024-08-22-203926",
      owner: "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J5R4K60NG20HC5F6D1A1HMWG.webp",
      title: "Bank in drive to raise saving culture amongst Tanzanians",
      link: "https://www.ippmedia.com/the-guardian/business/read/bank-in-drive-to-raise-saving-culture-amongst-tanzanians-2024-08-20-175557",
      owner: "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J5MW89C34SQVXWZ71SY0FESS.webp",
      title: "Tanzania's current account deficit shrinks by 49.5pc",
      link: "https://www.ippmedia.com/the-guardian/business/read/tanzanias-current-account-deficit-shrinks-by-495pc-2024-08-19-113228",
      owner: "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png"
    },
    {
      photo:
        "https://www.ippmedia.com/storage/post-feature-images/01J4K36X29AM9H7JNDM1GAPWZC.webp",
      title:
        "Bridging the gaps: Role of digital technology in strengthening healthcare provision in Tanzania",
      link: "https://www.ippmedia.com/the-guardian/features/read/bridging-the-gaps-role-of-digital-technology-in-strengthening-healthcare-provision-in-tanzania-2024-08-06-083952",
      owner: "https://1000logos.net/wp-content/uploads/2017/06/Reuters-Logo.png"
    },
    {
      photo:
        "https://www.ncmc.sua.ac.tz/wp-content/themes/suaweb2021/images/logo.png",
      title:
        "Decentralized finance for carbon credits trading: Innovating emissions reduction",
      link: "https://www.ncmc.sua.ac.tz/news/decentralized-finance-for-carbon-credits-trading-innovating-emissions-reduction",
      owner:
        "https://www.ncmc.sua.ac.tz/wp-content/themes/suaweb2021/images/logo.png"
    },
    {
      photo:
        "https://s.yimg.com/ny/api/res/1.2/Wu9jEW5PPa1Dxcwb3ILKsA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTcwNTtoPTQ3MTtjZj13ZWJw/https://media.zenfs.com/en/prnewswire.com/20e3b6d757505189fa5e3b28bc2788cb",
      title:
        "Huawei and Vodacom Tanzania Launch DigiTruck Program to Drive an Inclusive and Sustainable Digital Tanzania",
      link: "https://finance.yahoo.com/news/huawei-vodacom-tanzania-launch-digitruck-082600632.html",
      owner:
        "https://s.yimg.com/ny/api/res/1.2/Y7yRYhExsI_UDfOpi5jbzA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTExODtoPTQ4O2NmPXdlYnA-/https://s.yimg.com/os/creatr-uploaded-images/2021-02/fdc494d0-7160-11eb-bdff-bdf03c7194b2"
    },
    {
      photo:
        "https://www.capitalfm.co.ke/business/files/2024/08/IMG-20240828-WA0022.jpg",
      title:
        "Savannah Clinker outbids Tanzanian firm to acquire Bamburi Cement",
      link: "https://www.capitalfm.co.ke/business/2024/08/savannah-clinker-outbids-tanzanian-firm-to-acquire-bamburi-cement/",
      owner:
        "https://www.capitalfm.co.ke/business/files/2020/03/BUSINESS-Siteweb-LOGO.png"
    },

    {
      photo:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/08/UDSM-Tanzania-Koea-Yulho-MOU.png",
      title:
        "Tanzania Partners with South Korea to Construct a TZS 27 Billion Mineral Research Laboratory",
      link: "https://www.tanzaniainvest.com/mining/udsm-south-korea-mineral-research-laboratory",
      owner:
        "https://www.tanzaniainvest.com/wp-content/uploads/2023/02/TanzaniaInvest-logo-2023-white-600x80-1.png"
    },

    {
      photo:
        "https://www.tanzaniainvest.com/wp-content/uploads/2024/08/Tanzania-Fintech-Sandbox-BOT.png",
      title:
        "Tanzania Introduces Fintech Regulatory Sandbox to Boost Innovation and Financial Inclusion",
      link: "https://www.tanzaniainvest.com/finance/fintech-regulatory-sandbox-2024",
      owner:
        "https://www.tanzaniainvest.com/wp-content/uploads/2023/02/TanzaniaInvest-logo-2023-white-600x80-1.png"
    },
    {
      photo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1I-7Zm7oKoGxsXKQJ1fi28mgb0AMH-81ixA&s",
      title:
        "Tanzania collects Sh102.18 billion in nine years of Nyerere Bridge operation",
      link: "https://www.thecitizen.co.tz/tanzania/news/national/tanzania-collects-sh102-18-billion-in-nine-years-of-nyerere-bridge-operation-4740656",
      owner:
        "https://www.theeastafrican.co.ke/resource/blob/1368528/6a8841bcd9d2131a600bad69b7db123d/citizen-data.jpg"
    }
  ],
  Uganda: [
    {
      photo: "https://charmarnews.com/wp-content/uploads/2022/12/IMG-20221229-WA0023.jpg",
      title: "Govt registers shortfalls in all revenue segments",
      link: "https://www.monitor.co.ug/uganda/business/finance/govt-registers-shortfalls-in-all-revenue-segments--4800450",
      owner: "https://www.monitor.co.ug/"
    },
    {
      photo: "https://www.shutterstock.com/image-photo/independence-monument-waterfall-banana-tree-600w-1493631065.jpg",
      title: "Money in circulation grows due to high demand",
      link: "https://www.monitor.co.ug/uganda/business/finance/money-in-circulation-grows-due-to-high-demand-4790138",
      owner: "https://www.monitor.co.ug/"
    },
    {
      photo: "https://www.monitor.co.ug/resource/blob/4789344/020d85936eef472f7486ac298a9b3389/fin001-pix-data.gif",
      title: "Foreign reserves fall to all time low",
      link: "https://www.monitor.co.ug/uganda/business/finance/foreign-reserves-fall-to-all-time-low-4789342",
      owner: "https://www.monitor.co.ug/"
    },
    {
      photo: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTCwfBaCusVtpNq8XKzie5SKwyoHR1IWaXNTeEUW9hIibTtKGO_",
      title: "Economy still faces several risks, says BoU",
      link: "https://www.monitor.co.ug/uganda/business/finance/economy-still-faces-several-risks-says-bou-4789302",
      owner: "https://www.monitor.co.ug/"
    },
    {
      photo: "https://www.256businessnews.com/wp-content/uploads/2018/07/kasaija.jpg",
      title: "We must create decent jobs for our youth, says Kasaija",
      link: "https://www.monitor.co.ug/uganda/business/finance/we-must-create-decent-jobs-for-our-youth-says-kasaija--4800462",
      owner: "https://www.monitor.co.ug/"
    },
    
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/nT9k9kpTURBXy9mNzQ0YjYyYTI4YzhmMjE3M2RhNjViNTk3ZWY2NjRiMS5qcGeSlQMALc0DIM0BwpMFzQMWzQGu3gACoTAGoTEA",
      title: "The top 5 countries that fuel Africas economic growth",
      link: "https://www.pulse.ug/business/international/the-top-5-countries-that-fuel-africas-economic-growth/3xmygne",
      owner: "https://radp.ocdn.eu/"
    },
    {
      photo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKsnu9P7OKpzEQUKUcFJcEp-KQLy0BSVnDfA&s",
      title:
        "Cheque transactions drop to five-year low due to rising digital payments",
      link: "https://www.monitor.co.ug/uganda/business/markets/cheque-transactions-drop-to-five-year-low-due-to-rising-digital-payments-4784452",
      owner: "https://www.nationmedia.com/"
    },
    {
      photo:
        "https://i0.wp.com/www.pmldaily.com/wp-content/uploads/2024/10/Safeguarding-Uganda1.jpeg?w=1080&ssl=1",
      title:
        "Protecting Uganda’s Financial Future: Money Lenders Respond to National Concerns",
      link: "https://www.pmldaily.com/business/finance/2024/10/protecting-ugandas-financial-future-money-lenders-respond-to-national-concerns.html",
      owner: "https://www.pmldaily.com/"
    },
    {
      photo:
        "https://i0.wp.com/www.pmldaily.com/wp-content/uploads/2024/10/Absa.jpg?w=1000&ssl=1",
      title: "There is No Management Crisis in Uganda, Says UBA",
      link: "https://www.pmldaily.com/business/2024/10/there-is-no-management-crisis-in-uganda-says-uba.html",
      owner: "https://www.pmldaily.com/"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/ks-k9kpTURBXy9kMWIwYzU1YjU1Y2MwZTkwMmE4MGUxZDE0YTdkNjVkYi5qcGeSlQMAKM0FAM0C0JMFzQMWzQGu3gACoTAGoTEA",
      title: "Museveni Vows to Crush Moneylenders",
      link: "https://www.pulse.ug/business/domestic/museveni-vows-to-crash-money-lenders/k6fqclk",
      owner: "https://www.pulse.ug/"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/lj4k9kpTURBXy8yNDY5N2IwMWMzZDQ3Yjg0MjlhZTg5YjdmMGExYjJjNS5qcGeSlQMAL80F3M0DS5MFzQMWzQGu3gACoTAGoTEA",
      title:
        "Uganda's Oil Aspirations on Track as It Receives First Batch of Line Pipes",
      link: "https://www.pulse.ug/business/domestic/uganda-receives-key-shipment-for-its-oil-project/c58pq3b",
      owner: "https://www.pulse.ug/"
    },
    {
      photo:
        "https://i0.wp.com/www.pmldaily.com/wp-content/uploads/2024/09/IMG-20240927-WA0076.jpg?w=1080&ssl=1",
      title:
        "The Hidden Costs of China’s Cheap Renewable Energy for the Developing World",
      link: "https://www.pmldaily.com/news/2024/09/the-hidden-costs-of-chinas-cheap-renewable-energy-for-the-developing-world.html",
      owner:
        "https://www.pmldaily.com/wp-content/uploads/2020/07/pmldaily-big-2.png"
    },
    {
      photo:
        "https://i0.wp.com/www.pmldaily.com/wp-content/uploads/2024/09/Screenshot_20240926-195940.jpg?w=1079&ssl=1",
      title: "NSSF announces 11.5% interest rate for members",
      link: "https://www.pmldaily.com/business/2024/09/nssf-announces-11-5-interest-rate-for-members.html",
      owner:
        "https://www.pmldaily.com/wp-content/uploads/2020/07/pmldaily-big-2.png"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/-SPk9kpTURBXy85Y2Y1MTI3OGZjYTk1ZDcxZmJhNTQ5ODM3NDk3NmQ1My5qcGeSlQMAzHLNDkDNCASTBc0DFs0Brt4AAqEwBqExAA",
      title:
        "Uganda Airlines expands reach to Zambia, Zimbabwe with new routes",
      link: "https://www.pulse.ug/business/domestic/uganda-airlines-expands-reach-to-zambia-zimbabwe-with-new-routes/vmjbh5m",
      owner: "https://radp.ocdn.eu/logo/UG-WHITE.svg"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/U6Fk9kpTURBXy81MmE0OWJhMzVjM2EwZjk2NGNmMjI1ZjE5Yzk1ODdiYy5qcGeSlQMAzLvNBgDNA2CTBc0DFs0Brt4AAqEwBqExAA",
      title:
        "Gov't calls for establishment of 'Uganda Town' to compete with China Town",
      link: "https://www.pulse.ug/business/domestic/minister-evelyn-wants-a-uganda-town-to-compete-with-china-town/s4gphp3",
      owner: "https://radp.ocdn.eu/logo/UG-WHITE.svg"
    },
    {
      photo:
        "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQ4ak-gZNkG1i5teAUdgwAp7KrpVjhXtZd2B4POn3oNvrWxnvCl",
      title:
        "Govt turns to domestic financiers to close gaps created by reduced external borrowing",
      link: "https://www.monitor.co.ug/uganda/business/finance/govt-turns-to-domestic-financiers-to-close-gaps-created-by-reduced-external-borrowing--4767482",
      owner:
        "https://www.nationmedia.com/wp-content/uploads/2017/02/Daily-Monitor.png"
    },
    {
      photo:
        "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcRgezCBQUEjH_3bqK_PMdHVmIsprGVDAC1FKo2wjhBPjpHqdRE7",
      title:
        "Digital marks will be key in fighting supply of fake products – UNBS",
      link: "https://www.monitor.co.ug/uganda/business/markets/digital-marks-will-be-key-in-fighting-supply-of-fake-products-unbs--4765804",
      owner:
        "https://www.nationmedia.com/wp-content/uploads/2017/02/Daily-Monitor.png"
    },
    {
      photo:
        "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRjISQH2aJfryOyjIsS_XPOAO4-H5kfvKpczKHahKJcRFrVTcyo",
      title: "Govt’s rising need for cash excites securities investors",
      link: "https://www.monitor.co.ug/uganda/business/markets/govt-s-rising-need-for-cash-excites-securities-investors-4764424",
      owner:
        "https://www.nationmedia.com/wp-content/uploads/2017/02/Daily-Monitor.png"
    },
    {
      photo:
        "https://i0.wp.com/www.pmldaily.com/wp-content/uploads/2024/09/IMG-20240917-WA0063.jpg?w=1008&ssl=1",
      title: "Flex Money Group enters Ugandan market",
      link: "https://www.pmldaily.com/business/2024/09/flex-money-group-enters-ugandan-market.html",
      owner:
        "https://www.pmldaily.com/wp-content/uploads/2020/07/pmldaily-big-2.png"
    },
    {
      photo:
        "https://ocdn.eu/pulscms-transforms/1/zh5k9kpTURBXy80ODljZGYwNTI4ZWYxZjUxYmYyM2RiNjI4YWFjMGY4MC5qcGeSlQMAzEfNAujNAaOTBc0DFs0Brt4AAqEwBqExAA",
      title:
        "Joe Wavamuno Kayima, son of Ugandan billionaire, dies in Thailand",
      link: "https://www.pulse.ug/news/local/gordon-wavamunos-son-dies-in-bathroom-accident/4t0jjy4",
      owner: "https://radp.ocdn.eu/logo/UG-WHITE.svg"
    },
    {
      photo:
        "https://dims.apnews.com/dims4/default/dd431b7/2147483647/strip/true/crop/5064x3376+0+0/resize/1440x960!/format/webp/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2F45%2Fae%2F375dc197e7ca133db8b6aacaeb51%2F7114036e66914b62871d96def0fde7cc",
      title:
        "Accelerating Domestic Investment can lessen Uganda’s Investment Deficit",
      link: "https://apnews.com/article/uganda-oil-pipeline-abuses-china-8205be8e2ad8364d7aabcb6efab9fc5c",
      owner:
        "https://assets.apnews.com/fa/ba/9258a7114f5ba5c7202aaa1bdd66/aplogo.svg"
    },
    {
      photo:
        "https://images.livemint.com/img/2018/12/28/600x338/Companies_-_News_1545993790355.jpg",
      title: "IMF’s $1 Billion Program Expires, Denying Uganda Final Payout",
      link: "https://www.livemint.com/companies/news/imfs-1-billion-program-expires-denying-uganda-final-payout-11725555769389.html",
      owner: "https://www.livemint.com/lm-img/livemint-logo-v2.svg"
    },
    {
      photo: "https://kenyanwallstreet.com/wp-content/uploads/2021/03/SMEs.jpg",
      title:
        "International Trade Center Launches MSME Financing Gateway in Kenya, Uganda",
      link: "https://kenyanwallstreet.com/international-trade-center-launches-msme-financing-gateway-in-kenya-uganda/",
      owner:
        "https://kenyanwallstreet.com/wp-content/uploads/2018/04/The-Kenyan-Wall-Street-01-3.png"
    },
    {
      photo:
        "https://cdn.ugbusiness.com/wp-content/uploads/MSME-financing-gateway-launch.webp",
      title:
        "Micro, Small and Medium Enterprises (MSME) financing gateway platform launched in Uganda",
      link: "https://ugbusiness.com/2024/09/company-releases/micro-small-and-medium-enterprises-msme-financing-gateway-platform-launched-in-uganda",
      owner:
        "https://mediaobserver.co.ke/wp-content/uploads/2024/05/ugbusiness.png"
    },
    {
      photo:
        "https://i0.wp.com/techtrendske.co.ke/wp-content/uploads/2021/10/Liquid-Intelligent-Technologies.jpeg?w=1000&ssl=1",
      title: "Liquid upgrades its 1300km fibre route between Kenya and Uganda",
      link: "https://techtrendske.co.ke/2024/09/12/liquid-upgrades-its-1300km-fibre-route-between-kenya-and-uganda/",
      owner:
        "https://techtrendske.co.ke/wp-content/uploads/2024/06/Asset-11mdpi.png"
    }
  ]
};

const defaultEmojiList: Emoji[] = [
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f44d/512.gif",
    alt: "👍",
    reactionType: "Like"
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f44e/512.gif",
    alt: "👎",
    reactionType: "Dislike"
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f60d/512.gif",
    alt: "😍",
    reactionType: "Love"
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f604/512.gif",
    alt: "😄",
    reactionType: "Haha"
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f973/512.gif",
    alt: "🥳",
    reactionType: "Wow"
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f614/512.gif",
    alt: "😢",
    reactionType: "Sad"
  },
  {
    src: "https://fonts.gstatic.com/s/e/notoemoji/latest/1f621/512.gif",
    alt: "😡",
    reactionType: "Angry"
  }
];

const FeedCardComponent: React.FC<FeedCardComponentProps> = ({
  selectedCountry
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [userReactions, setUserReactions] = useState<Record<number, Emoji[]>>(
    {}
  );
  const [emojiList, setEmojiList] = useState<Emoji[]>([]);
  const [showLoader, setShowLoader] = useState(true);
  const router = useRouter();

  const [feedsReaction] = useMutation(FEEDS_REACTION);
  console.log("reactions", feedsReaction);

  useEffect(() => {
    const storedEmojiList = localStorage.getItem("emojiList");
    if (storedEmojiList) {
      setEmojiList(JSON.parse(storedEmojiList));
    } else {
      setEmojiList(defaultEmojiList);
      localStorage.setItem("emojiList", JSON.stringify(defaultEmojiList));
    }
  }, []);

  useEffect(() => {
    const storedReactions = localStorage.getItem("userReactions");
    if (storedReactions) {
      setUserReactions(JSON.parse(storedReactions));
    }
  }, []);

  // Timeout to simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => setAnchorEl(null);

  const handleEmojiSelect = async (emoji: Emoji) => {
    if (selectedIndex === null || !FeedData[selectedCountry]) return;

    const selectedCard = FeedData[selectedCountry][selectedIndex];

    console.log("selectedCard", selectedCard);

    const currentReactions = userReactions[selectedIndex] || [];

    console.log("currentReactions", currentReactions);

    const alreadyReacted = currentReactions.some(
      (reaction) => reaction.reactionType === emoji.reactionType
    );

    try {
      if (alreadyReacted) {
        await feedsReaction({
          variables: {
            data: {
              feedId: selectedCard.id,
              reaction: emoji.reactionType
            }
          }
        });

        const updatedReactions = currentReactions.filter(
          (reaction) => reaction.reactionType !== emoji.reactionType
        );

        setUserReactions((prevReactions) => {
          const newReactions = {
            ...prevReactions,
            [selectedIndex]: updatedReactions
          };
          localStorage.setItem("userReactions", JSON.stringify(newReactions));
          return newReactions;
        });
      } else {
        await feedsReaction({
          variables: {
            data: {
              feedId: selectedCard.id,
              reaction: emoji.reactionType
            }
          }
        });

        const updatedReactions = [...currentReactions, emoji];

        setUserReactions((prevReactions) => {
          const newReactions = {
            ...prevReactions,
            [selectedIndex]: updatedReactions
          };
          localStorage.setItem("userReactions", JSON.stringify(newReactions));
          return newReactions;
        });
      }

      handleClose();
    } catch (error) {
      console.error("Error reacting to feed:", error);
    }
  };

  const handleCardClick = (link: string) => {
    router.push(link);
  };

  const feedsToDisplay = FeedData[selectedCountry] || [];

  return (
    <Box sx={{ display: "flex", gap: "2rem", flexDirection: "column" }}>
      {showLoader
        ? Array.from(new Array(3)).map((_, index) => (
            <Box
              key={index}
              sx={{
                padding: "10px 9px",
                background: "#18181C",
                borderRadius: "10px"
              }}
            >
              <Skeleton
                variant="rectangular"
                sx={{
                  width: "100%",
                  height: "150px",
                  marginBottom: "1px",
                  borderRadius: "10px"
                }}
              />

              <Skeleton
                variant="text"
                sx={{
                  fontSize: "1rem",
                  width: "30%",
                  marginBottom: "1px",
                  height: "40px"
                }}
              />

              <Skeleton
                variant="text"
                sx={{
                  fontSize: "14px",
                  width: "95%",
                  marginBottom: "1px",
                  height: "40px"
                }}
              />

              <Skeleton
                variant="text"
                sx={{
                  fontSize: "14px",
                  width: "40%",
                  marginBottom: "1px",
                  height: "40px"
                }}
              />
            </Box>
          ))
        : feedsToDisplay.map((card, index) => (
            <Box
              key={index}
              sx={{
                padding: "10px 9px",
                background: "#18181C",
                borderRadius: "10px",
                cursor: "pointer"
              }}
            >
              <Box
                style={{ textDecoration: "none" }}
                onClick={() => handleCardClick(card.link)}
              >
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    paddingBottom: "55.25%"
                  }}
                >
                  <Image
                    src={card?.photo}
                    alt={card?.owner}
                    layout="fill"
                    objectFit="cover"
                    style={{ borderRadius: "4px" }}
                  />
                </Box>
                {/* <Box
                  sx={{
                    paddingTop: "10px",
                  }}
                >
                  <Image
                    src={card?.owner}
                    alt={card?.owner}
                    height={30}
                    width={70}
                    style={{ borderRadius: "4px" }}
                  />
                </Box> */}
                <Box
                  sx={{
                    fontWeight: 400,
                    fontSize: "14px",
                    fontFamily: "DM Sans",
                    color: "#fff",
                    padding: "10px 2px 1rem 0"
                  }}
                >
                  {card?.title}
                </Box>
              </Box>

              {/* <Box sx={{ display: "flex", alignItems: "center" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#212126",
                    borderRadius: "20px",
                    padding: "5px",
                  }}
                >
                  <AddReactionIcon
                    sx={{
                      height: 23,
                      width: 24,
                      cursor: "pointer",
                      background: "#212126",
                      borderRadius: "50%",
                      padding: "3px",
                    }}
                    onClick={(
                      event: React.MouseEvent<SVGSVGElement, MouseEvent>
                    ) => {
                      const target =
                        event.currentTarget as unknown as HTMLElement;
                      setSelectedIndex(index);
                      setAnchorEl(target);
                    }}
                  />
                  {userReactions[index]?.length > 0 && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        ml: 1,
                        gap: "5px",
                      }}
                    >
                      {userReactions[index].map((reaction, idx) => (
                        <Image
                          key={idx}
                          src={reaction.src}
                          alt={reaction.alt}
                          width={22}
                          height={22}
                          style={{
                            background: "#212126",
                            padding: "3px",
                            borderRadius: "50%",
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </Box>

                <StatsCard>
                  <Popover
                    open={Boolean(anchorEl)}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                    anchorOrigin={{
                      vertical: "top",
                      horizontal: "center",
                    }}
                    transformOrigin={{
                      vertical: "bottom",
                      horizontal: "center",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        gap: "10px",
                        padding: "10px",
                        background: "#212126",
                        borderRadius: "5px",
                      }}
                    >
                      {emojiList.map((emoji, idx) => (
                        <Image
                          key={idx}
                          src={emoji.src}
                          alt={emoji.alt}
                          width={34}
                          height={34}
                          style={{
                            cursor: "pointer",
                            borderRadius: "50%",
                          }}
                          onClick={() => handleEmojiSelect(emoji)}
                        />
                      ))}
                    </Box>
                  </Popover>
                </StatsCard>
              </Box> */}
            </Box>
          ))}
    </Box>
  );
};

export default FeedCardComponent;
