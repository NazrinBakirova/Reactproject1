// export default function App(){
//     const now = new Date()
//     return(
//         <div>
//           <header>
//             <h3>Result University</h3>

//             <span>TIME : {now.toLocaleTimeString()}</span>
//           </header>
//           <main>
//  <h1>Hello React!!</h1>
//           </main>
//         </div>
//     )
// }

import BannerTable from "./components/bannerTable/BannerTable";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import PortfolioTable from "./components/portfolioTable/PortfolioTable";
import SkillsTable from "./components/skillsTable/SkillsTable";

export default function App(){
return(
    <>
  <Header/>
   <BannerTable/>
   <SkillsTable/>
   <PortfolioTable/>
   <Footer/>
  </>
)
  
}