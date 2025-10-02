import react from "react" ;
import { Image,StyleSheet,Dimensions } from "react-native";

import Texto from "./Texto";
import topo from "../../assets/assets/topo.png";

const widht = Dimensions.get('screen').widht;

export default function Topo({titulo}){
    return <>
    <Image source={topo} style={estilos.topo}/>
    <Texto style={estilo.titulo}> {titulo} </Texto>
    </>
}

const estilos = StyleSheet.create ({

    topo:{
        widht: "100%",
        height: 578 / 786 * widht,
    },
titulo:{
   Iwidht:"100%",
   position: "absolute",
   textAlign:"center",
   fontSize:16,
   lineHeight:26,
   color:'white',
   fontWeight:"bold",
   padding: 16,
}
});