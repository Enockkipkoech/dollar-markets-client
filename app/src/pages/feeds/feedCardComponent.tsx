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
    //Brian UPdated this content
    // {
    //   photo:
    //     "https://lh3.googleusercontent.com/ZW0lOI_7vtIaD6FjzG7BSHiQqdibuK-68mQLZRwhwFBwrkksoQSQLaUCrzWY2xjARbbopWUQSK09xduQK17mnkfbPlsV=s512",
    //   title:
    //     "Gen Z protests eroded Sh53 billion at NSE in three months – report",
    //   link: "https://www.the-star.co.ke/business/kenya/2024-08-22-gen-z-protests-eroded-sh53-billion-at-nse-in-three-months-report/",
    //   owner: "https://static-tuko.akamaized.net/tuko/img/logo-header.svg"
    // },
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
        "https://lh3.googleusercontent.com/smQ9roSJBu59MDBgKvp8KdjI1SI6XMXG_blcF_pyKjZ7rqMqmxf0HU2Do9S1SIAdcL4md7BdFbTY0roZEtuyTBedle1Xhaff6XisNY_n=s750",
      title: "Kenya drives Google search for AI meaning and use",
      link: "https://www.the-star.co.ke/business/kenya/2024-08-22-kenya-drives-google-search-for-ai-meaning-and-use/",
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
      photo:
        "https://lh3.googleusercontent.com/cv4mkfxL4W1Ed0TlCFe0PXlKEKJ4jVUxJiBODdyK0V_U1BjQPdrZQ9-hR5SXjhbFqfUNvgtOFzq5WaQBCzBIda82kH5tIOekRPHJ7PbXVXk=s750",
      title:
        "Kenya top African states reaping big from business process outsourcing",
      link: "https://www.the-star.co.ke/business/kenya/2024-08-27-kenya-top-african-states-reaping-big-from-business-process-outsourcing/",
      owner: "https://www.the-star.co.ke/publication/custom/static/logo.png"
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
        "https://unsplash.com/photos/turned-on-monitoring-screen-qwtCeJ5cLYs",
      title: "Tanzanian (DSEI) Market Analysis & Valuation",
      link: "https://simplywall.st/markets/tz",
      owner: "https://simplywall.st/?view"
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
        "https://www.tanzaniainvest.com/agriculture/us-to-invest-83-million-in-agriculture-and-food-companies",
      title: "US to Invest $83 Million in 9 Tanzanian Agriculture",
      link: "https://www.tanzaniainvest.com/agriculture/us-to-invest-83-million-in-agriculture-and-food-companies",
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
                borderRadius: "10px"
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
