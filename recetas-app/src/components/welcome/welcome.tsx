"use client";
import Image from "next/image";
import {motion} from "framer-motion";

export default function Welcome() {
    const text = "¿Quién es mi creador?";

    const letters = {
        hidden: {
            opacity: 0,
            y: -50,
            rotate: -10
        },
        visible: {
            opacity: 1,
            y: 0,
            rotate: 0,           
        }
    };

    return (

    <div className="flex flex-col items-center gap-8 py-12">  

        {/* Esta parte es solo para la imagen  */}
        <Image  className="bg-transparent"
            src="/images/RecetarioComunitarioF.png"
            width={500}
            height={500}
            alt="Logo del recetario comunitario"
        />

        {/* Esto es para que al titulo se le aplique el efecto de ir creandose poco a poco  */}
        <h1 className="text-4xl italic text-black">{text.split("").map((char,index) => (
            <motion.span 
                key={index}
                variants={letters}
                initial="hidden"
                animate="visible"
                transition={{
                    duration: 0.5,
                    delay: index * 0.05
                }}
                style={{ display: "inline-block" }}
            >
                {char === " " ? "\u00A0" : char}
            </motion.span>
        ))} 
        </h1>

        {/* Este es el parrafo que explica quien es el creador  */}
        <motion.p
            className="text-black text-base/7 italic text-center max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0}}
            transition={{
                duration: 0.8,
                delay: text.length * 0.05 + 0.3
            }}
        >Mi creador es un estudiante el cual en su tiempo libre le entraron las ganas 
        de crear una página que se sienta fresca, reconocible y además en la cual 
        todos puedan compartir su conocimiento a través de sus recetas propias, 
        mi idea con este proyecto es tener una comunidad la cual publique todo tipo de 
        recetas que sean aprovechadas por los distintos usuarios, no importa sino eres 
        un chef o alguien que cocina mucho lo importante es aprender y compartir, espero 
        disfruten mucho de la página!!!
        </motion.p>
     
    </div>
    
    )
}  