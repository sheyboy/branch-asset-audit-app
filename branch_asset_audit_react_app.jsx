import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Building2,
  CheckCircle2,
  ClipboardList,
  CloudUpload,
  Database,
  Download,
  Image as ImageIcon,
  Loader2,
  Mail,
  Plus,
  RefreshCw,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Trash2,
  UploadCloud,
  User,
  X,
} from "lucide-react";

// --------------------------
// Data
// --------------------------
const branches = [
  "BURMA ROAD APAPA BRANCH",
  "IDUMOTA  BRANCH",
  "BROAD   STREET  BRANCH",
  "AGUDA  BRANCH",
  "OSHOGBO BRANCH",
  "IKORODU  BRANCH",
  "ALLEN AVENUE  IKEJA BRANCH",
  "AMINU KANO ABUJA BRANCH",
  "TRANS AMADI BRANCH",
  "KADUNA BRANCH",
  "KANO BRANCH",
  "VICTORIA ISLAND BRANCH",
  "LAGOS ISLAND, KING GEORGE V BRANCH",
  "AKURE BRANCH",
  "DUGBE MARKET IBADAN BRANCH",
  "ABA, EZIUKWU ROAD",
  "JOS BRANCH",
  "WARRI, SAPELE ROAD",
  "OLU OBASANJO BRANCH",
  "ASABA BRANCH",
  "CALABAR BRANCH",
  "GOMBE BRANCH",
  "ONITSHA BRANCH",
  "IDEJO BRANCH",
  "BENIN BRANCH",
  "BIRNIN KEBBI BRANCH",
  "COMMERCIAL ROAD, APAPA BRANCH",
  "MAKURDI BRANCH",
  "BAUCHI BRANCH",
  "MAIDUGURI",
  "UYO",
  "ABEOKUTA BRANCH",
  "ADO-EKITI",
  "ILORIN BRANCH",
  "MINNA BRANCH",
  "SOKOTO BRANCH",
  "CREEK ROAD APAPA BRANCH",
  "TRADE FAIR BRANCH",
  "TINCAN ISLAND BRANCH",
  "OLD OJO BRANCH",
  "IPAJA BRANCH",
  "PALM AVENUE BRANCH",
  "SIMBIAT ABIOLA  IKEJA BRANCH",
  "IWO ROAD  IBADAN BRANCH",
  "KATSINA BRANCH",
  "OWERRI BRANCH",
  "YOLA BRANCH",
  "ASHAKA CASH CENTRE",
  "BONNY CASH CENTRE",
  "YENOGOA BRANCH",
  "OBAJANA CASH CENTRE",
  "IKOTA BRANCH",
  "ADETOKUNBO ADEMOLA BRANCH",
  "ASPAMDA BRANCH",
  "ALABA INTERNATIONAL MARKET BRANCH",
  "UNIBEN BRANCH",
  "NNEWI BRANCH",
  "MARYLAND BRANCH",
  "UMUAHIA BRANCH",
  "OGUNLANA DRIVE BRANCH",
  "LAFIA BRANCH",
  "AWKA 2 BRANCH",
  "GUSAU BRANCH",
  "OGUI ROAD BRANCH",
  "FESTAC TOWN BRANCH",
  "LIGALI AYORINDE",
  "ILUPEJU BRANCH",
  "IBAFON BRANCH",
  "POINT ROAD BRANCH",
  "NATIONAL ASSEMBLY BRANCH",
  "GARKI BRANCH",
  "OGBA BRANCH",
  "LOKOJA BRANCH",
  "SAPELE ROAD BRANCH",
  "UNIVERSITY OF NIGERIA ENUGU BRANCH",
  "AGIP  ROAD BRANCH",
  "BANK ROAD PH BRANCH",
  "ASOKORO BRANCH",
  "DUTSE, SANI ABACHA WAY",
  "USELU BRANCH",
  "IDI-ARABA BRANCH",
  "AGBARA BRANCH",
  "KUBWA BRANCH",
  "LEKKI CHEVRON BRANCH",
  "WUSE MARKET BRANCH",
  "RUMUOKORO BRANCH",
  "BODIJA BRANCH 1",
  "ADEOLA ODEKU BRANCH",
  "BICHI BRANCH",
  "MUR MOHAMMED WAY, KANO",
  "NEW MARKET ROAD BRANCH",
  "ALAUSA BRANCH",
  "JOS STREET BRANCH",
  "OJODU BERGER BRANCH",
  "OBIGBO BRANCH",
  "GARKI AREA 11 BRANCH",
  "15 AZIKWE ROAD",
  "NEW COURT ROAD BRANCH",
  "MATORI BRANCH",
  "IHIALA BRANCH",
  "ALFRED REWANE ROAD",
  "71 ADENIRAN OGUNSANYA BRANCH",
  "MAZA MAZA BRANCH",
  "ALI AKILU ROAD BRANCH",
  "BANK ROAD OWERRI BRANCH",
  "ADEOLA HOPEWELL BRANCH",
  "ORON BRANCH",
  "48 MARINA BRANCH",
  "AWKA BRANCH 1",
  "OKPARA AVENUE BRANCH",
  "ADO OWO ROAD BRANCH",
  "FOLAWIYO STREET BRANCH",
  "WOJI BRANCH",
  "ALAGBADO BRANCH",
  "JOS 1 BRANCH",
  "KAZAURE BRANCH",
  "MISSION ROAD BRANCH",
  "OKE ILEWO BRANCH",
  "CALABAR  1",
  "WUSE 2 BRANCH",
  "UP IWEKA BRANCH",
  "IKOT EKPENE BRANCH",
  "IKORODU  2 BRANCH",
  "ENUGU ROAD ",
  "BROAD STREET 2 BRANCH",
  "BRIDGE HEAD BRANCH",
  "ONDO BRANCH",
  "TEJUOSHO BRANCH",
  "ELEME BRANCH",
  "DUKKU BRANCH",
  "YAMALTU DEBA BRANCH",
  "GBOKO MAIN BRANCH",
  "KATSINA 2 BRANCH",
  "SOKOTO 2 BRANCH",
  "IFAKO-GBAGADA BRANCH",
  "ILESHA BRANCH",
  "DAMATURU BRANCH",
  "67 ST FINBARRS RD-BARIGA",
  "OYO BRANCH",
  "ABAKALIKI BRANCH  1",
  "OBA AKRAN BRANCH",
  "AWOLOWO ROAD 2 BRANCH",
  "TEXTILE MILL ROAD BRANCH",
  "OKENE BRANCH",
  "MOLONEY BRANCH",
  "BODIJA BRANCH 2",
  "EKWULOBIA MAIN BRANCH",
  "GBOKO BRANCH",
  "KARU BRANCH",
  "ZARIA BRANCH",
  "ORLU BRANCH",
  "ISOLO 1 BRANCH",
  "ILUPEJU 2 BRANCH",
  "OJOO BRANCH",
  "OGBOMOSO BRANCH",
  "STOCK EXCHANGE",
  "UTAKO BRANCH",
  "KENYATTA BRANCH",
  "AGBOR BRANCH",
  "IWO ROAD 2 BRANCH",
  "SULEJA BRANCH",
  "LADOKE AKINTOLA BLVD BRANCH",
  "GBAGADA BRANCH",
  "LEKKI 1 BRANCH",
  "AJOSE ADEOGUN BRANCH",
  "JIBOWU BRANCH",
  "IJERO EKITI CASH CENTRE",
  "NAHCO BRANCH",
  "UNIZIK BRANCH",
  "DEI DEI BRANCH",
  "OPEBI BRANCH",
  "KETU BRANCH",
  "ORILE COKER",
  "FUNTUA BRANCH",
  "RCCG CAMP BRANCH",
  "ABULE-EGBA BRANCH",
  "BELLO ROAD BRANCH KANO",
  "KACHIA ROAD KADUNA",
  "PLOT105 OLU OBASANJO PH BRANCH",
  "TALATA MAFARA",
  "FAULKS ROAD BRANCH ABA",
  "FED MIN OF JUSTICE BRANCH",
  "EKOTEDO BRANCH IBADAN",
  "RING ROAD, IBADAN BRANCH",
  "ILE IFE BRANCH",
  "UCH IBADAN BRANCH",
  "OAU ILE IFE BRANCH",
  "SATELLITE TOWN BRANCH",
  "OTTA BRANCH",
  "IKEJA, AWOLOWO WAY",
  "OGOJA BRANCH",
  "OJOTA BRANCH",
  "NNAMDI AZIKWE STREET IDUMOTA BRANCH",
  "DAURA BRANCH",
  "DECO ROAD BRANCH",
  "EGBEDA BRANCH",
  "ODOGUNYAN BRANCH",
  "ILARO BRANCH",
  "IKOTUN BRANCH",
  "SOMOLU BRANCH",
  "SAPELE BRANCH",
  "IJEBU-ODE BRANCH",
  "BUKURU BRANCH",
  "ABUJA NNPC TOWERS BRANCH",
  "COVENANT BRANCH",
  "AYOBO BRANCH",
  "EJIGBO BRANCH",
  "EKPOMA BRANCH",
  "23 AIRPORT ROAD BRANCH",
  "OKADA BRANCH",
  "UMUDIKE BRANCH",
  "ZAKI IBIAM BRANCH",
  "LASU BRANCH",
  "A2 AHMADU BELLO WAY BRANCH",
  "EASTERN BULKCEMENT BRANCH",
  "KAFANCHAN BRANCH",
  "ADEKUNLE AJASIN UNIVERSITY CAMPUS BRANCH",
  "BODE THOMAS BRANCH",
  "32 AKA ROAD BRANCH",
  "SAGAMU BRANCH",
  "IJESHATEDO BRANCH",
  "MUSHIN BRANCH",
  "UNIVERSITY OF LAGOS BRANCH",
  "OTURKPO BRANCH",
  "KATIN KWARI BRANCH",
  "MARARABA BRANCH",
  "IRE AKARI BRANCH",
  "SABO YABA BRANCH",
  "ENUGU STATE UNIVERSITY BRANCH",
  "AGBANI ROAD BRANCH",
  "UNN NSUKKA BRANCH",
  "CHALLENGE BRANCH",
  "RUMUKURISHI BRANCH",
  "UNIPORT BRANCH",
  "ABAKALIKI ROAD ENUGU",
  "BAYERO UNIVERSITY BRANCH",
  "AMINU KANO TEACHING HOSPITAL BRANCH",
  "AZIKIWE ROAD PHC BRANCH",
  "MAITAMA BRANCH",
  "GWAGWALADA BRANCH",
  "KUMO BRANCH",
  "UNGWAN RIMI BRANCH",
  "NNPC REFINERY KADUNA BRANCH",
  "MALUMFASHI BRANCH",
  "BIDA BRANCH",
  "MURI OKUNOLA BRANCH",
  "SAKA TINUBU BRANCH",
  "LAWANSON BRANCH",
  "IJU BRANCH",
  "USMAN DANFODIO UNIVERSITY BRANCH",
  "IKOKWU BRANCH",
  "EKET BRANCH",
  "AUCHI BRANCH",
  "UMUNZE BRANCH",
  "NEKEDE BRANCH",
  "ABAKPA NIKE BRANCH",
  "GUMI MAIN MARKET",
  "OSHODI BRANCH",
  "IDIMU BRANCH",
  "ANCHAU BRANCH",
  "ADENIJI ADELE BRANCH",
  "RSUST BRANCH",
  "MBAISE BRANCH",
  "DURUMI BRANCH",
  "FRANCE ROAD BRANCH",
  "DOPEMU BRANCH",
  "MINNA 2 BRANCH",
  "BIU BRANCH",
  "OGIDI BRANCH",
  "SINGER MARKET BRANCH",
  "IHAMA BRANCH",
  "FESTAC 2 BRANCH",
  "ANYIGBA BRANCH",
  "AJILOSUN, ADO EKITI BRANCH",
  "OOU BRANCH",
  "ABAKILIKI 2 BRANCH",
  "AKUTE BRANCH",
  "EPE BRANCH",
  "ADEPUTY MANAGERIRALTY WAY BRANCH",
  "IBAFO BRANCH",
  "KEFFI BRANCH",
  "HADEJIA BRANCH",
  "ADEYEMI COLLEGE OF EDUCATION",
  "REDEEMER UNIVERSITY EDE BRANCH",
  "KAFUR BRANCH",
  "DANJA BRANCH",
  "EKITI STATE UNIVERSITY  BRANCH",
  "IBEJU LEKKI",
  "POTISKUM BRANCH",
  "GWARIMPA BRANCH",
  "EBUTE METTA BRANCH",
  "KWARA STATE POLYTECHNIC",
  "LAUTECH BRANCH",
  "LASU CAMPUS BRANCH",
  "SHAGARI BRANCH",
  "PH, TRANS AMADI",
  "ISOLO, ASA-AFARIOGUN STREET, AJAO ESTATE",
  "GIBBS STREET BRANCH",
  "ONITSHA, NEW MARKET ROAD",
  "KANO, MURTALA MOHAMMED WAY",
  "LAGOS ISLAND, MARINA",
  "PH, 222 IKWERRE ROAD",
  "APAPA, WHARF ROAD",
  "IKEJA, LADIPO OLUWOLE STREET",
  "KADUNA, 1 KACHIA ROAD",
  "GARKI ABUJA, CENTRAL BUSINESS AREA",
  "DEI DEI ABUJA, BUILDING MATERIALS MARKET",
  "JOS, COMMERCIAL AREA",
  "OWERRI, WAAST AVENUE, IKENEGBU",
  "ENUGU,GARDEN AVENUE",
  "ONITSHA, PORT HARCOURT ROAD",
  "MAIDUGURI, BURGA ROAD",
  "LAGOS ISLAND, BALOGUN STREET",
  "IBADAN, LEBANON STREET",
  "ALABA INTERNATIONAL, OLD GARAGE",
  "VICTORIA ISLAND, ADEOLA ODEKU",
  "RET SHOP -FED. SECRETARIAT ABJ(061",
  "UROMI BRANCH",
  "TRADE FAIR COMPLEX, ASPAMDA, HALL 2",
  "MATORI, LADIPO STREET",
  "ABEOKUTA, UACN COMPLEX IBARA",
  "COKER, LAGOS/BADAGRY EXPRESSWAY",
  "APATA-IBADAN BRANCH",
  "NNEWI, EDO-EZEMEWI STREET",
  "MAKURDI, NEW BRIDGE ROAD",
  "ABAKALIKI, OGOJA ROAD",
  "BENIN , AKPAKPAVA STREET",
  "PH, FOT ONNE",
  "UMUAHIA, LIBRARY AVENUE",
  "BBA LAGOS, ATIKU ABUBAKAR PLAZA",
  "WUSE II ABUJA, ADETOKUNBO ADEMOLA CRESCENT",
  "ILORIN, IBRAHIM TAIWO ROAD",
  "MINNA, PAIKO ROAD",
  "KATSINA, NAGODO ROAD",
  "AKURE, OYEMEKUN STREET",
  "SOKOTO, MAIDUGURI ROAD",
  "UYO, ABAK ROAD",
  "EBUTE METTA, MARKET STREET OYINGBO",
  "ENUGU, OKPARA AVENUE",
  "ONITSHA, SOKOTO ROAD.",
  "IKOYI, AWOLOWO ROAD",
  "JOS,  AHMADU BELLO WAY",
  "LAGOS ISLAND, BROAD STREET",
  "IKEJA, 60 OPEBI ROAD",
  "KANO, BANK ROAD",
  "ONITSHA, IWEKA ROAD",
  "LAFIA, DOMA ROAD",
  "GARKI ABUJA, MOHAMMED BUHARI WAY",
  "AKWANGA, KEFFI ROAD",
  "PH, 50 IKWERRE ROAD",
  "KADUNA, 23 AHMADU BELLO WAY",
  "NYANYA ABUJA, OPP. NYANYA SHOPPING COMPLEX",
  "ONITSHA, OGBARU ENAMEL WARE MARKET",
  "AWKA, AZIKIWE STREET",
  "ALABA INTERNATIONAL, DOBBILL PLAZA AVENUE",
  "SAKI BRANCH",
  "JOS, CLUB ROAD",
  "NNEWI, OLD NKWO MARKET ROAD",
  "BUKURU, OLD JOS ROAD",
  "KEFFI, ABUBAKAR BURGA STREET",
  "BBA LAGOS, BANK PLAZA",
  "GBOKO BRANCH",
  "TRADE FAIR COMPLEX, ASPAMDA OFFICE BLOCK 2",
  "GARKI ABUJA, AHMADU BELLO WAY",
  "ABA, ASA ROAD",
  "SULEJA, IBB MARKET",
  "OGBA, IJAIYE ROAD",
  "OTTA, OTTA INDUSTRIAL LAYOUT",
  "YENAGOA, CBD ABACHA ROAD",
  "APAPA, OSHODI EXPRESSWAY",
  "LAGOS ISLAND, OKE ARIN",
  "PORT HARCOURT 82/88 ABA RD",
  "YABA, HERBERT MACAULAY ROAD BRANCH",
  "IKORODU, 83 LAGOS ROAD",
  "LOKOJA, MURTALA MUHAMMED WAY",
  "OWERRI, DOUGLAS ROAD",
  "GOMBE, BIU RD.",
  "OSHOGBO, GBONGAN-IBADAN ROAD",
  "IKERE BRANCH",
  "LEKKI, LEKKI-EPE EXPRESSWAY",
  "JAJI, COMMAND AND STAFF COLLEGE",
  "MUBI, MOHAMMED BELLO WAY",
  "JALINGO, HAMMAN RUN WAY",
  "GUSAU, CANTEEN ROAD",
  "LAGOS ISLAND, ENU OWA STREET",
  "ORLU, ORLU INTERNATIONAL MARKET",
  "BIRNIN KEBBI, SANI ABACHA ROAD",
  "KUBWA ABUJA, NASCO ROAD",
  "FESTAC TOWN, SECOND AVENUE",
  "BENIN, SAPELE ROAD",
  "BENIN, UGBOWO ROAD",
  "IYANA IPAJA, LAGOS ABEOKUTA EXPRESS WAY",
  "ZONE 4 ABUJA, HERBERT MACAULEY WAY",
  "APOMU BRANCH",
  "NSUKKA, ENUGU/OBA ROAD",
  "OWERRI, ORLU ROAD",
  "BENIN, MISSION ROAD",
  "IREE BRANCH",
  "SEME BORDER, BADAGRY EXPRESS WAY",
  "LAWANSON/ITIRE RD BRANCH",
  "ERUWA BRANCH",
  "OWODE YEWA MARKET BRANCH",
  "NEW KARU BRANCH",
  "AMUWO ODOFIN BRANCH",
  "ONITSHA, NKPOR DEMUDE BRANCH",
  "OWERRI, WETHERAL ROAD BRANCH",
  "ZARIA BRANCH",
  "APAPA, LIVERPOOL ROAD",
  "ALAUSA ASHABI COLE BRANCH",
  "IDI IROKO BORDER BRANCH",
  "AKANRAN - IBADAN BRANCH",
  "MAZA MAZA, OLD OJO ROAD",
  "OBIGBO PH, LOCATION ROAD",
  "SAGAMU, AKARIGBO STREET",
  "GWAGWALADA ABUJA, PARK LANE",
  "ENUGU, AGBANI ROAD",
  "WUSE 2 ABUJA, AMINU KANO CRESCENT",
  "ISOLO, MUSHIN ROAD",
  "APAPA, BURMA ROAD",
  "ENUGU, 9TH MILE",
  "UYO, BANK LAYOUT",
  "IKOM, OKIMI OSABOR STREET",
  "KANO, FRANCE ROAD, SABON GARI",
  "GWARINPA",
  "WARRI OKUMAGBA AVENUE",
  "OKIGWE, WESLEY QUARTERS OKIGWE RD",
  "AJAH, LEKKI - EPE EXPRESSWAY",
  "OREGUN, ZIATECH ROAD OREGUN",
  "ENUGU, COAL CAMP MISSION AVENUE",
  "IDIMU, IDIMU ROAD IKOTUN",
  "MBAISE, AHIARA JUNCTION MBAISE",
  "ONDO, YABA ROAD",
  "OGBOR HILL, IKOT EKPENE ROAD ABA",
  "OBOSI, CITY BISCUIT ROAD",
  "ENUGU, PRESIDENTIAL ROAD",
  "AGBOR, OLD LAGOS - ASABA ROAD",
  "ZONE 5 ABUJA, MICHAEL OKPARA STREET",
  "IJEBU ODE, 35 IBADAN ROAD",
  "KADUNA, BENIN STREET/KANO ROAD",
  "BENIN, 123 BENIN-AGBOR ROAD",
  "ILASA, APAPA OSHODI EXPRESSWAY",
  "PH, SILVER VALLEY TRANS-AMADI RD",
  "OKIGWE, 58 OWERRI ROAD",
  "OKOTA, 56 AGO PALACE WAY",
  "APONGBON, ISSA WILLIAMS/OFFIN RD",
  "ALAOJI, ABA - PORT HARCOURT ROAD",
  "GBAGADA, GBAGADA EXPRESSWAY",
  "ILESHA, ITA BALOGUN STREET",
  "UMUAHIA, IKOT - EKPENE ROAD",
  "ABAK, IKOT - EKPENE ROAD",
  "WARRI, UDU ROAD",
  "ILORIN, UMARU AUDI ROAD",
  "IKEJA GRA, JOEL OGUNNAIKE STREET",
  "OTTA, IDIROKO ROAD",
  "IBADAN, OKE - ADO",
  "PH, RUMUOKORO EAST - WEST ROAD",
  "OWERRINTA,KM 3 UMUIKAA/OWERRI RD",
  "CALABAR, MAYNE AVENUE",
  "MAGODO, CMD ROAD IKOSI",
  "AKOWONJO, SHASHA ROAD",
  "ABEOKUTA, ADATAN ROAD",
  "ILE - IFE, LAGERE ROAD",
  "IBADAN, AGODI UCH SECOND GATE",
  "PH, OLU OBASANJO WAY",
  "CALABAR, NDIDEM USANG ISO ROAD",
  "ENUGU, NIKE LAKE ROAD",
  "ALABA, DENSINE PLAZA OLOJO DRIVE",
  "KADUNA, ISA KAITA ROAD",
  "OJUELEGBA, SHIFAWU STREET",
  "MARYLAND,MOBOLAJI BANK ANTHONY WAY",
  "IBADAN, AGBENI MARKET",
  "BADAGRY, JOSEPH DOSU ROAD",
  "ONITSHA, NOTTIDGE ST MAIN MARKET",
  "ORE BRANCH",
  "OBALENDE, KEFFI STREET",
  "SURULERE, ENITAN STREET AGUDA",
  "ASABA, 163 NNEBISI ROAD",
  "OSHODI, OSHODI-APAPA EXPRESSWAY",
  "OKIJA, OLD OKIJA IHIALA OGUTA RD",
  "AJAH, ADDO ROAD",
  "UGHELLI, MARKET ROAD",
  "OGBOMOSHO, ILORIN ROAD",
  "MAFOLUKU, INTL AIRPORT ROAD",
  "LIFE CAMP ABUJA, JABI-KARMO ROAD",
  "LEKKI PHASE I, ADEPUTY MANAGERIRALTY WAY",
  "RET SHOP - OSISIOMA (001",
  "RETAIL SHOP - ARIARIA (001",
  "RET SHOP - JANKARA , LAGOS ISD(002",
  "RET SHOP - 316 ABA ROAD (003",
  "RET SHOP - ODUA ROAD, PHC (003",
  "RET SHOP - OKOTA, ISOLO LAGOS (004",
  "RET SHOP - WARRI (005",
  "RET SHOP - BAYERO UNI. KANO (007",
  "RET SHOP - RORO PORT (010",
  "RET SHOP - ALUMINUM VILLAGE (011",
  "OWO BRANCH",
  "RET SHOP- SAVANNAH SUITES, ABJ(013",
  "RET SHOP - KATAKO (015",
  "RET SHOP - FUTO (017",
  "RET SHOP - UNIV. OF MAIDUGURI (020",
  "SANGO-IBADAN BRANCH",
  "RET SHOP - N/BANK MAKURDI (034",
  "RET SHOP - EBONYI STATE UNIV (035",
  "RET SHOP - UMUAHIA (039",
  "RET SHOP - TEJUOSHO MKT, LAG (050",
  "RET SHOP - IDDO, EBUTE METTA",
  "RET SHOP - OGUNLANA DRIVE (051",
  "RET SHOP - UNIVERSITY OF JOS (055",
  "RET SHOP - DAWANUA, KANO (058",
  "RET SHOP-NASS. STATE UNI.KEFFI(073",
  "RET SHOP -AREA 1 COMPLEX ABUJA(077",
  "RET SHOP - GUDU MARKET, ABUJA (077",
  "RET SHOP - NGWA ROAD (078",
  "RET SHOP - ISHERI, BERGER",
  "RET SHOP - IFAKO AGEGE (080",
  "RET SHOP-NIGER DELTA UNI. MINI(082",
  "RET SHOP-KIRIKIRI, APAPA LAGOS(083",
  "RET SHOP - OLD ABA ROAD, PH (086",
  "RET SHOP - IFAKO GBAGADA (087",
  "RET SHOP - BARIGA AKOKA (087",
  "RET SHOP - KETU (088",
  "RET SHOP - IMO STATE SECTARIAT(090",
  "RET SHOP - NAZE MARKET (090",
  "RET SHOP - IKOTA, VGC LAGOS (095",
  "RET SHOP - DALEKO (099",
  "RET SHOP - MAFOLUKU (027",
  "RET SHOP - OJUWOYE MARKET (099",
  "MONOTAN-IBADAN BRANCH",
  "RET SHOP - IYANA IPAJA (110",
  "RET SHOP - ZARIA (127",
  "RET SHOP - BABCOCK UNIVERSITY (137",
  "IPETU IJESHA BRANCH",
  "GADA MARKET BRANCH",
  "BORI BRANCH",
  "KAURA NAMODA BRANCH",
  "OKPANAM ROAD BRANCH",
  "EKENWA-BENIN BRANCH",
  "GBAGI MARKET BRANCH",
  "ABULOMA CLOSA OUTLET ",
  "BOGIJE CLOSA OUTLET ",
  "SANGOTEDO CLOSA OUTLET ",
  "YENEGOA CLOSA OUTLET ",
  "OLEH CLOSA OUTLET ",
  "AGULERI CLOSA OUTLET ",
  "AGBOWA CLOSA OUTLET ",
  "EGBE CLOSA OUTLET ",
  "GONIN-GORA CLOSA OUTLET ",
  "OKENE CLOSA OUTLET ",
  "ISIOKPO BRANCH",
  "ETIEBET’S HOUSE BRANCH ",
  "NUMBER ONE BRANCH ",
  "ORIWU BRANCH ",
  "TRINITY TOWERS BRANCH",
  "CEMETARY MARKET BRANCH, ABA",
  "ONITSHA - RELIEF MARKET BRANCH",
  "ONITSHA - 33 TRANS-NKISI BRANCH",
  "OBA BRANCH",
  "OWERRI - ALABA MARKET BRANCH",
  "UNIVERSITY OF IBADAN,CAMPUS BRANCH",
  "REGIONAL OFFICE PORT HARCOURT",
  "AWKUZU BRANCH",
  "12 ABA ROAD BRANCH",
  "SABO, OWODE-YEWA BRANCH",
  "IFO BRANCH",
  "WUYE BRANCH",
  "ALAGBADO 2",
  "AYOBO 2",
  "IDASHO IBEJU BRANCH",
  "GUMEL BRANCH",
  "ELELE BRANCH",
  "KURA BRANCH",
  "WUDIL BRANCH",
  "OWERRI REGIONAL OFFICE",
  "ISE-EKITI BRANCH",
  "IGWURUTA BRANCH",
  "BAUCHI 2 BRANCH",
  "AZARE BRANCH",
  "TAURA BRANCH",
  "BIRNIN KUDU BRANCH",
  "ARGUNGUN BRANCH",
  "KAMBA BRANCH",
  "KABBA BRANCH",
  "IDAH BRANCH",
  "ABRAKA BRANCH",
  "JIKWOYI BRANCH",
  "SABONGIDA ORA",
  "ORBA ULTRA-MODERN MARKET BRANCH ",
  "NEW KENYATTA ",
  "GEZAWA BRANCH",
  "BINGHAM UNIVERSITY BRANCH",
  "GWADABAWA BRANCH",
];

const assetTypes = [
  "High level Building Sign",
  "Pylon Sign",
  "ATM Signage",
  "Welcome Stand",
  "Mantrap Branding",
  "2 in 1 Suggestion box",
  "Hanging Danglers",
  "Banking Hall Wall Branding",
  "Teller Backdrop",
  "Writing/Signing Tables",
  "Product Stand",
  "ATM Divider",
  "ATM Shield/Side Guard",
  "ATM Building Signage (24/7)",
  "Banking Hall Glass Branding",
];

// --------------------------
// IndexedDB helpers (store blobs, avoid localStorage quota)
// --------------------------
const DB_NAME = "branch-audit-db";
const STORE_NAME = "audits"; // value shape { branch, managerName, managerEmail, addedAssets: [{asset, blob}] }

function openDB() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "branch" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbGet(branch) {
  const db = await openDB();
  return new Promise<any>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(branch);
    getReq.onsuccess = () => resolve(getReq.result || null);
    getReq.onerror = () => reject(getReq.error);
  });
}

async function idbPut(record) {
  const db = await openDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const putReq = store.put(record);
    putReq.onsuccess = () => resolve();
    putReq.onerror = () => reject(putReq.error);
  });
}

async function idbDelete(branch) {
  const db = await openDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const delReq = store.delete(branch);
    delReq.onsuccess = () => resolve();
    delReq.onerror = () => reject(delReq.error);
  });
}

async function idbListKeys() {
  const db = await openDB();
  return new Promise<string[]>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const keys: string[] = [];
    const req = store.openCursor();
    req.onsuccess = () => {
      const cursor = req.result as IDBCursorWithValue | null;
      if (cursor) {
        keys.push((cursor.value as any).branch);
        cursor.continue();
      } else {
        resolve(keys);
      }
    };
    req.onerror = () => reject(req.error);
  });
}

// --------------------------
// Utilities
// --------------------------
function classNames(...arr) {
  return arr.filter(Boolean).join(" ");
}

function fileToImageBitmap(file: File) {
  return new Promise<ImageBitmap>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      createImageBitmap(new Blob([reader.result as ArrayBuffer]))
        .then(resolve)
        .catch(reject);
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

async function compressImageToBlob(file: File, maxBytes = 300 * 1024) {
  // Downscale in steps and compress to JPEG to keep size reasonable
  const bitmap = await fileToImageBitmap(file);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not supported");

  let width = bitmap.width;
  let height = bitmap.height;

  const MAX_DIM = 1600; // cap large images to control size
  if (width > MAX_DIM || height > MAX_DIM) {
    const scale = Math.min(MAX_DIM / width, MAX_DIM / height);
    width = Math.floor(width * scale);
    height = Math.floor(height * scale);
  }

  canvas.width = width;
  canvas.height = height;
  ctx.drawImage(bitmap, 0, 0, width, height);

  let quality = 0.9;
  let blob: Blob | null = await new Promise((res) => canvas.toBlob(res, "image/jpeg", quality));

  // Iterate quality until under size or quality floor
  while (blob && blob.size > maxBytes && quality > 0.4) {
    quality -= 0.1;
    blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", quality));
  }

  if (!blob) throw new Error("Failed to encode image");
  return blob;
}

function blobToObjectUrl(blob: Blob) {
  return URL.createObjectURL(blob);
}

async function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

function downloadFile(filename: string, data: Blob | string) {
  const url = typeof data === "string" ? data : URL.createObjectURL(data);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (typeof data !== "string") URL.revokeObjectURL(url);
}

// --------------------------
// UI atoms
// --------------------------
function Step({ index, label, active, done }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={classNames(
          "flex h-8 w-8 items-center justify-center rounded-full border",
          active && "bg-black text-white border-black",
          done && !active && "bg-green-600 text-white border-green-600",
          !active && !done && "bg-white text-gray-700 border-gray-300"
        )}
      >
        {done ? <CheckCircle2 className="h-5 w-5" /> : <span className="text-sm font-semibold">{index}</span>}
      </div>
      <div className={classNames("text-sm font-medium", active ? "text-black" : "text-gray-600")}>{label}</div>
    </div>
  );
}

function EmptyState({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed p-10 text-center">
      <Icon className="h-10 w-10" />
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-gray-600">{subtitle}</p>
      {action}
    </div>
  );
}

// --------------------------
// Main App
// --------------------------
export default function App() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [managerName, setManagerName] = useState("");
  const [managerEmail, setManagerEmail] = useState("");
  const [branch, setBranch] = useState("");
  const [branchQuery, setBranchQuery] = useState("");
  const [assetQuery, setAssetQuery] = useState("");
  const [selectedAsset, setSelectedAsset] = useState(assetTypes[0]);
  const [addedAssets, setAddedAssets] = useState<{ asset: string; blob: Blob; previewUrl: string }[]>([]);
  const [saving, setSaving] = useState(false);
  const [sending, setSending] = useState(false);
  const [webhook, setWebhook] = useState("");

  // Load small profile from localStorage
  useEffect(() => {
    try {
      const json = localStorage.getItem("branchManagerInfo");
      if (json) {
        const data = JSON.parse(json);
        setManagerName(data.name || "");
        setManagerEmail(data.email || "");
        setBranch(data.branch || "");
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "branchManagerInfo",
        JSON.stringify({ name: managerName, email: managerEmail, branch })
      );
    } catch {}
  }, [managerName, managerEmail, branch]);

  // Load progress from IndexedDB when branch changes
  useEffect(() => {
    if (!branch) return;
    let cancelled = false;
    (async () => {
      try {
        const record = await idbGet(branch);
        if (!record || cancelled) return;
        setManagerName(record.managerName || managerName);
        setManagerEmail(record.managerEmail || managerEmail);
        const withPreviews = await Promise.all(
          (record.addedAssets || []).map(async (a) => ({
            asset: a.asset,
            blob: a.blob,
            previewUrl: blobToObjectUrl(a.blob),
          }))
        );
        setAddedAssets(withPreviews);
      } catch (e) {
        console.warn("IndexedDB load failed", e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [branch]);

  const filteredBranches = useMemo(() => {
    const q = branchQuery.trim().toLowerCase();
    if (!q) return branches.slice(0, 200); // show first 200 for speed
    return branches.filter((b) => b.toLowerCase().includes(q)).slice(0, 200);
  }, [branchQuery]);

  const filteredAssets = useMemo(() => {
    const q = assetQuery.trim().toLowerCase();
    return assetTypes.filter((a) => a.toLowerCase().includes(q));
  }, [assetQuery]);

  const completedCount = addedAssets.length;
  const totalAssets = assetTypes.length;
  const allAdded = completedCount === totalAssets;

  async function addAssetFromFile(file: File) {
    const blob = await compressImageToBlob(file);
    const previewUrl = blobToObjectUrl(blob);
    const entry = { asset: selectedAsset, blob, previewUrl };

    const unique = !addedAssets.find((a) => a.asset === selectedAsset);
    if (!unique) {
      alert("You already added this asset");
      return;
    }

    const next = [...addedAssets, entry];
    setAddedAssets(next);
    try {
      setSaving(true);
      await idbPut({ branch, managerName, managerEmail, addedAssets: next.map(({ asset, blob }) => ({ asset, blob })) });
    } catch (e) {
      console.warn("IndexedDB save failed", e);
      alert("Save failed. The app will still keep your files in memory");
    } finally {
      setSaving(false);
    }
  }

  async function removeAsset(assetName: string) {
    const next = addedAssets.filter((a) => a.asset !== assetName);
    setAddedAssets(next);
    try {
      setSaving(true);
      await idbPut({ branch, managerName, managerEmail, addedAssets: next.map(({ asset, blob }) => ({ asset, blob })) });
    } catch (e) {
      console.warn("IndexedDB save failed", e);
    } finally {
      setSaving(false);
    }
  }

  async function clearAudit() {
    if (!branch) return;
    if (!confirm("This will clear this branch audit")) return;
    await idbDelete(branch);
    setAddedAssets([]);
  }

  function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) addAssetFromFile(file);
  }

  async function exportJSON() {
    const payload = {
      branch,
      managerName,
      managerEmail,
      timestamp: new Date().toISOString(),
      assets: await Promise.all(
        addedAssets.map(async (a) => ({ asset: a.asset, imageDataUrl: await blobToDataUrl(a.blob) }))
      ),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    downloadFile(`${branch || "branch"}-audit.json`, blob);
  }

  async function submitToWebhook() {
    if (!webhook) {
      alert("Add your Google Apps Script URL in Settings");
      return;
    }
    const payload = {
      branch,
      managerName,
      managerEmail,
      timestamp: new Date().toISOString(),
      assets: await Promise.all(
        addedAssets.map(async (a) => ({ asset: a.asset, imageDataUrl: await blobToDataUrl(a.blob) }))
      ),
    };
    try {
      setSending(true);
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      alert("Assets submitted successfully");
    } catch (e) {
      alert("Submit failed. Try Export JSON instead");
    } finally {
      setSending(false);
    }
  }

  function goNext() {
    if (step === 1) {
      if (!managerName.trim()) return alert("Enter your full name");
      if (!managerEmail.trim()) return alert("Enter your email address");
      if (!branch.trim()) return alert("Select your branch");
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  }

  function goPrev() {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  }

  return (
    <div className="mx-auto max-w-6xl p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-7 w-7" />
          <div>
            <h1 className="text-xl font-bold">Branch Asset Audit</h1>
            <p className="text-xs text-gray-600">Fast audit. Clear photos. Safe storage.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="rounded-full">IndexedDB storage</Badge>
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
        </div>
      </div>

      {/* Stepper */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Step index={1} label="Your info" active={step === 1} done={step > 1} />
            <Step index={2} label="Add assets" active={step === 2} done={step > 2} />
            <Step index={3} label="Review and submit" active={step === 3} done={false} />
          </div>
        </CardContent>
      </Card>

      {/* Content */}
      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><User className="h-5 w-5" /> Manager details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="mname">Full name</Label>
                    <Input id="mname" value={managerName} onChange={(e) => setManagerName(e.target.value)} placeholder="Jane Doe" />
                  </div>
                  <div>
                    <Label htmlFor="memail">Email</Label>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <Input id="memail" value={managerEmail} onChange={(e) => setManagerEmail(e.target.value)} placeholder="name@company.com" />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label>Branch</Label>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="sm:col-span-2">
                      <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                        <Input
                          placeholder="Search branches"
                          className="pl-9"
                          value={branchQuery}
                          onChange={(e) => setBranchQuery(e.target.value)}
                        />
                      </div>
                      <div className="mt-2 max-h-60 overflow-auto rounded-xl border p-2">
                        {filteredBranches.length === 0 ? (
                          <p className="p-2 text-sm text-gray-600">No branch found</p>
                        ) : (
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {filteredBranches.map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => setBranch(b)}
                                className={classNames(
                                  "rounded-lg border p-2 text-left text-sm hover:bg-gray-50",
                                  branch === b && "border-black bg-gray-50"
                                )}
                              >
                                <div className="flex items-center gap-2">
                                  <Building2 className="h-4 w-4" />
                                  <span>{b}</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      {branch && (
                        <p className="mt-2 text-sm">Selected: <span className="font-medium">{branch}</span></p>
                      )}
                    </div>
                    <div className="rounded-2xl border bg-gray-50 p-3 text-sm">
                      <p className="font-medium">Tips</p>
                      <ul className="mt-2 list-disc pl-5 text-gray-600">
                        <li>Pick the exact branch</li>
                        <li>Use clear photos</li>
                        <li>Save progress often</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-end gap-2">
                  <Button variant="secondary" onClick={() => { setManagerName(""); setManagerEmail(""); setBranch(""); }}>Reset</Button>
                  <Button onClick={goNext}>Continue</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><ClipboardList className="h-5 w-5" /> Add assets</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-end gap-3">
                    <div className="grow">
                      <Label>Asset type</Label>
                      <div className="mt-1 flex items-center gap-2">
                        <Search className="h-4 w-4 text-gray-500" />
                        <Input placeholder="Search assets" value={assetQuery} onChange={(e) => setAssetQuery(e.target.value)} />
                      </div>
                      <div className="mt-2 grid max-h-40 grid-cols-1 gap-2 overflow-auto rounded-xl border p-2 sm:grid-cols-2">
                        {filteredAssets.map((a) => {
                          const used = !!addedAssets.find((x) => x.asset === a);
                          return (
                            <button
                              key={a}
                              type="button"
                              onClick={() => setSelectedAsset(a)}
                              disabled={used}
                              className={classNames(
                                "rounded-lg border p-2 text-left text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50",
                                selectedAsset === a && "border-black bg-gray-50"
                              )}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <ImageIcon className="h-4 w-4" />
                                  <span>{a}</span>
                                </div>
                                {used && <Badge variant="secondary">Added</Badge>}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="w-full lg:w-72">
                      <Label>Upload photo</Label>
                      <div
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={onDrop}
                        className="mt-1 flex h-36 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-4 text-center hover:bg-gray-50"
                        onClick={() => document.getElementById("file-input")?.click()}
                      >
                        <UploadCloud className="h-6 w-6" />
                        <p className="mt-1 text-sm">Drag and drop</p>
                        <p className="text-xs text-gray-600">or click to choose</p>
                        <input
                          id="file-input"
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) addAssetFromFile(f);
                            e.currentTarget.value = "";
                          }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-gray-600">The app compresses photos to keep storage healthy</p>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  {addedAssets.length === 0 ? (
                    <EmptyState
                      icon={ImageIcon}
                      title="No assets yet"
                      subtitle="Pick an asset and add a clear photo"
                      action={<div className="mt-3"><Button onClick={() => document.getElementById("file-input")?.click()}><Plus className="mr-2 h-4 w-4" /> Add photo</Button></div>}
                    />
                  ) : (
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge>{completedCount} of {totalAssets} added</Badge>
                          <Progress value={(completedCount / totalAssets) * 100} className="w-40" />
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="secondary" onClick={clearAudit}><Trash2 className="mr-2 h-4 w-4" /> Clear branch</Button>
                          <Button onClick={() => setStep(3)}><CheckCircle2 className="mr-2 h-4 w-4" /> Review</Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {addedAssets.map((a) => (
                          <div key={a.asset} className="group overflow-hidden rounded-2xl border">
                            <div className="relative aspect-[4/3] w-full bg-gray-100">
                              <img src={a.previewUrl} alt={a.asset} className="h-full w-full object-cover" />
                              <button
                                type="button"
                                onClick={() => removeAsset(a.asset)}
                                className="absolute right-2 top-2 rounded-full bg-white p-1 shadow hover:bg-gray-50"
                                aria-label="Remove"
                              >
                                <X className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="flex items-center justify-between p-3">
                              <div className="text-sm font-medium">{a.asset}</div>
                              <Badge variant="secondary">Photo added</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between">
                    <Button variant="secondary" onClick={goPrev}>Back</Button>
                    <Button onClick={goNext}>Continue</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Settings className="h-5 w-5" /> Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <Label>Google Apps Script URL</Label>
                    <Input placeholder="Paste your webhook URL" value={webhook} onChange={(e) => setWebhook(e.target.value)} />
                    <p className="mt-1 text-xs text-gray-600">The app sends JSON with base64 images</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={exportJSON}><Download className="mr-2 h-4 w-4" /> Export JSON</Button>
                    <Button onClick={submitToWebhook} disabled={sending}>
                      {sending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />} Submit
                    </Button>
                  </div>
                  <Separator />
                  <div className="rounded-xl bg-gray-50 p-3 text-xs text-gray-700">
                    <p className="font-medium">Storage note</p>
                    <p>IndexedDB stores images as blobs to avoid localStorage quota issues</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="step3" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5" /> Review and submit</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border p-4">
                    <h3 className="text-sm font-semibold">Branch</h3>
                    <p className="mt-1 text-sm">{branch || "Not set"}</p>
                  </div>
                  <div className="rounded-2xl border p-4">
                    <h3 className="text-sm font-semibold">Manager</h3>
                    <p className="mt-1 text-sm">{managerName || "Not set"}</p>
                    <p className="text-sm text-gray-600">{managerEmail || "Not set"}</p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Badge>{completedCount} of {totalAssets} added</Badge>
                      <Progress value={(completedCount / totalAssets) * 100} className="w-40" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" onClick={() => setStep(2)}>Add more</Button>
                      <Button onClick={submitToWebhook} disabled={sending}>
                        {sending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />} Submit
                      </Button>
                      <Button variant="outline" onClick={exportJSON}><Download className="mr-2 h-4 w-4" /> Export JSON</Button>
                    </div>
                  </div>

                  {addedAssets.length === 0 ? (
                    <EmptyState icon={ImageIcon} title="No photos to review" subtitle="Go back and add assets" />
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {addedAssets.map((a) => (
                        <div key={a.asset} className="overflow-hidden rounded-2xl border">
                          <div className="relative aspect-[4/3] w-full bg-gray-100">
                            <img src={a.previewUrl} alt={a.asset} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex items-center justify-between p-3">
                            <div className="text-sm font-medium">{a.asset}</div>
                            <Badge variant="secondary">Ready</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between">
                    <Button variant="secondary" onClick={goPrev}>Back</Button>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" onClick={exportJSON}><Download className="mr-2 h-4 w-4" /> Export JSON</Button>
                      <Button onClick={submitToWebhook} disabled={sending}>
                        {sending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />} Submit
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Admin drawer substitute */}
            <div className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Database className="h-5 w-5" /> Saved branches</CardTitle>
                </CardHeader>
                <CardContent>
                  <SavedBranches onLoad={async (b) => {
                    setBranch(b);
                    setStep(2);
                  }} />
                </CardContent>
              </Card>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SavedBranches({ onLoad }: { onLoad: (b: string) => void }) {
  const [keys, setKeys] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const k = await idbListKeys();
        setKeys(k);
      } catch (e) {
        console.warn(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function remove(key: string) {
    if (!confirm("Delete this saved audit")) return;
    await idbDelete(key);
    setKeys((prev) => prev.filter((k) => k !== key));
  }

  if (loading) {
    return <p className="text-sm text-gray-600">Loading saved branches</p>;
  }

  if (keys.length === 0) {
    return <p className="text-sm text-gray-600">No saved branches</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {keys.map((k) => (
        <div key={k} className="flex items-center justify-between rounded-xl border p-3">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            <span className="text-sm font-medium">{k}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" onClick={() => onLoad(k)}>Open</Button>
            <Button size="sm" variant="ghost" onClick={() => remove(k)}><Trash2 className="h-4 w-4" /></Button>
          </div>
        </div>
      ))}
    </div>
  );
}
