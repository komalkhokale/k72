import React, { useState } from "react";

const Page3 = () => {
  const [hovered, setHovered] = useState(null);

  const members = [
    { role: "Conseillère", name: "Sophie Auger", image: "/1.jpg" },
    { role: "Directeur principal", name: "Carl Godbout", image: "/2.jpg" },
    { role: "Conseillère", name: "Claire Robert", image: "/3.jpg" },
    { role: "VPP et directeur général", name: "Pierre-Luc Paiement", image: "/4.jpg" },
    { role: "Directrice artistique", name: "Mélanie Laviolette", image: "/5.jpg" },
    { role: "Directrice conseil", name: "Meggie Lavoie", image: "/6.jpg" },
    { role: "Directeur artistique", name: "Alex Sauvageau", image: "/7.jpg" },
    { role: "Directeur artistique", name: "Philippe Perreault", image: "/8.jpg" },
    { role: "Conseiller", name: "Philippe Perreault", image: "/9.jpg" },
    { role: "Stratège", name: "Béatrice Roussin", image: "/10.jpg" },
    { role: "Conseillère", name: "Lou Gravel-Jean", image: "/11.jpg" },
    { role: "Planificateur stratégique principal", name: "Olivier Roeyaerts", image: "/12.jpg" },
    { role: "Coordonatrice", name: "Lawrence Meunier", image: "/13.jpg" },
    { role: "Directrice principale", name: "Isabelle Beauchemin", image: "/14.jpg" },
  ];

  return (
    <div id="page3" className="relative font-[font2]">
      <div id="elem-container">
        {members.map((member, i) => {
          const isHovered = hovered === i;
          return (
            <div
              key={i}
              className="relative border-b-[1px] p-3 border-amber-50 cursor-pointer"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Smooth Animated Image */}
              <div
                className="absolute z-10 left-1/2 -translate-x-1/2 w-[350px] h-[450px] bg-cover bg-center rounded-lg shadow-lg pointer-events-none"
                style={{
                  backgroundImage: `url(${member.image})`,
                  top: isHovered ? "-250px" : "-270px",
                  opacity: isHovered ? 1 : 0,
                  transform: `translateX(-50%) scale(${isHovered ? 1 : 0.95})`,
                  transition: "all 0.4s ease-in-out",
                }}
              />

              <div className="overlay"></div>
              <div className="flex justify-between">
                <h2>{member.role}</h2>
                <h2 className="text-4xl uppercase">{member.name}</h2>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Page3;
