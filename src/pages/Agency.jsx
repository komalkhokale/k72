import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";
import Page3 from "./AgencePage3";
import Page from "./PageScrollStack";
import PageScrollStack from "./PageScrollStack";

const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);

  const imageDivRef = useRef(null);
  const imageRef = useRef(null);

  const imageArray = [
    "../../public/2.jpg",
    "../../public/3.jpg",
    "../../public/4.jpg",
    "../../public/5.jpg",
    "../../public/6.jpg",
    "../../public/7.jpg",
    "../../public/8.jpg",
    "../../public/9.jpg",
    "../../public/10.jpg",
    "../../public/11.jpg",
    "../../public/12.jpg",
    "../../public/13.jpg",
    "../../public/14.jpg",
  ];

  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        // markers: true,
        start: "top 28%",
        end: "top 10%",
        pin: true,
        pinSpacing: false,
        pinReparent: true,
        pinType: "transform",
        scrub: 1, // smooth scrubbing with 1s easing
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length);
          } else {
            imageIndex = imageArray.length - 1;
          }
          imageRef.current.src = imageArray[imageIndex];
        },
      },
    });
  });

  return (
    <div className="parent text-white bg-[#111]">
      <div id="page1" className="py-1">
        <div
          ref={imageDivRef}
          className="absolute px-0 overflow-hidden lg:h-[20vw] h-[30vw] lg:rounded-3xl rounded-xl lg:w-[15vw] w-[25vw] lg:top-30 -top-80 lg:left-[30vw] left-[30vw]"
        >
          <img
            ref={imageRef}
            className="h-full object-cover w-full"
            src="../../public/1.jpg"
            alt=""
          />
        </div>
        <div className="relative font-[font2]">
          <div className="lg:mt-[55vh] mt-[30vh]">
            <h1 className="text-[20vw] text-center uppercase leading-[18vw]">
              Soixan7e <br />
              Douze
            </h1>
          </div>
          <div className="lg:pl-[40%] lg:mt-20 mt-4 p-3">
            <p className="lg:text-5xl text-xl leading-tight">
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
              Notre curiosité nourrit notre créativité. On reste humbles et on
              dit non aux gros egos, même le vôtre. Une marque est vivante. Elle
              a des valeurs, une personnalité, une histoire. Si on oublie ça, on
              peut faire de bons chiffres à court terme, mais on la tue à long
              terme. C’est pour ça qu’on s’engage à donner de la perspective,
              pour bâtir des marques influentes.
            </p>
          </div>
        </div>
      </div>

      <div id="page2" className=" h-screen">
        <div className="relative font-[font2] h-full flex justify-between p-[10vw] px-[13vw] gap-[3vw]">
          <div className="">
            <h2 className="font-bold text-lg">
              Nos projets_ naissent dans l’humilité, grandissent dans la
              curiosité et vivent grâce à la créativité sous toutes ses formes.
            </h2>
          </div>

          <div>
            <h2 className="font-bold text-lg">
              Notre création_ bouillonne dans un environnement où le talent a le
              goût d’exploser. Où on se sent libre d’être la meilleure version
              de soi-même.
            </h2>
          </div>

          <div>
            <h2 className="font-bold text-lg">
              Notre culture_ c’est l’ouverture aux autres. Point. Tout
              l’équipage participe à bâtir une agence dont on est fiers.
            </h2>
          </div>
        </div>
      </div>

      <Page3 />

      <PageScrollStack/>

      <div id="footer" className="flex flex-col justify-between h-[20vw] mt-10">
        <div className="flex justify-between p-7">
          <div className="flex justify-between gap-2">
            <h4 className="border-2 px-6 text-7xl font-bold rounded-full">FB</h4>
            <h4 className="border-2 px-6 text-7xl font-bold rounded-full">IG</h4>
            <h4 className="border-2 px-6 text-7xl font-bold rounded-full">IN</h4>
            <h4 className="border-2 px-6 text-7xl font-bold rounded-full">BE</h4>
          </div>
          <div>
            <h4 className="border-2 px-6 text-7xl font-bold rounded-full">CONTACT</h4>
          </div>
        </div>

        <div className="flex align-center justify-center py-3 gap-5 text-medium font-bold">
          <h4>Politique de confidentialité</h4>
          <h4>Avis de confidentialité</h4>
          <h4>Rapport éthique</h4>
          <h4>Rapport éthique</h4>
        </div>
      </div>


    </div>
  );
};

export default Agence;
