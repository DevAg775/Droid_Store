import { ContactComp } from "../components/contact";
import { FooterComp } from "../components/footer";
import { Navbar } from "../utils/navbar";

export default function contact(){
    return (<>
    <Navbar></Navbar>
    <ContactComp></ContactComp>
    <FooterComp></FooterComp>
    </>)
}