import opBanner from '../assets/images/penAndPaper/op-banner.jpg';
import opSchiff from '../assets/images/penAndPaper/op-schiff.webp';
import opKarte from '../assets/images/penAndPaper/op-karte.webp';
import opEastBlue from '../assets/images/penAndPaper/op-east-blue.jpg';
import winterkoenigin from '../assets/images/penAndPaper/winterkoenigin.webp';
import runenherrscher from '../assets/images/penAndPaper/runenherrscher.webp';
import randwache from '../assets/images/digitalArt/RandwachenTruppe.webp';
import guteFee from '../assets/images/penAndPaper/gute-fee.jpg';
import foundry from '../assets/images/penAndPaper/foundry-module.jpg';

// Nur Key-Art und Gestaltung, keine Inhalte aus laufenden Kampagnen
export const penAndPaperProjects = [
    {
        title: "Eigene Foundry-Module",
        description: "Erweiterungen für Foundry VTT.",
        image: foundry
    },
    {
        title: "Vier Meere, eigene Wege",
        description: "Leseseite unserer Piraten-Kampagne.",
        media: [
            { type: "image", src: opBanner },
            { type: "image", src: opSchiff },
            { type: "image", src: opKarte },
            { type: "image", src: opEastBlue }
        ]
    },
    {
        title: "Die Winterkönigin",
        description: "Lebendes Kampagnenbuch.",
        image: winterkoenigin
    },
    {
        title: "Runenherrscher",
        description: "Leseseite unserer Runenherrscher-Runde.",
        image: runenherrscher
    },
    {
        title: "Agenten der Randwache",
        description: "Unsere längste Kampagne als Leseseite.",
        image: randwache
    },
    {
        title: "Detektiv Gute Fee",
        description: "Roman in Arbeit, ein Märchen-Noir.",
        image: guteFee
    }
];
