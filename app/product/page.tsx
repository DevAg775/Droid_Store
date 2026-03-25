import { FooterComp } from "../components/footer";
import { Navbar } from "../utils/navbar";
import { ProductComp } from "../components/productcom";

export default function about (){
    return(
        <>
        <Navbar></Navbar>
        <ProductComp></ProductComp>
        <FooterComp></FooterComp>
        </>
    )
}