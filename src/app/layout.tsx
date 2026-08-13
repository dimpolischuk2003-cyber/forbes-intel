import "./globals.css";
import Link from "next/link";
export const metadata={title:"Forbes Intel",description:"Competitive intelligence for Forbes Ukraine"};
const nav=[["/","Overview"],["/creatives","Creatives"],["/landings","Landing Pages"],["/offers","Offers"],["/opportunities","Opportunities"]];
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="uk"><body><aside><div className="brand">FORBES <span>INTEL</span></div><div className="small">Competitive Intelligence</div><nav>{nav.map(([h,l])=><Link key={h} href={h}>{l}</Link>)}</nav><div className="asideFoot">MVP · Digital Subscription<br/>UA + global references</div></aside><main>{children}</main></body></html>}
