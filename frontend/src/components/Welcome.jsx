import React from "react";
import Github from "../assets/github.png";
import Jenkins from "../assets/jenkins.png";
import Azure from "../assets/azure.png";
import Cloudflare from "../assets/cloudflare.png";
import Cyberark from "../assets/cyberark.png";
import Docker from "../assets/docker.png";
import Urbancode from "../assets/urbancode.png";
import Aws from "../assets/aws.png";
import Zegocloud from "../assets/zegocloud.png";
import styled from "styled-components";

const Welcome = () => {
  // All data of cards of home page
  const welcomeCardsData = [
    {
      href: "https://github.com/",
      imgSrc: Github,
      imgAlt: "Github Image",
      description:
        "GitHub is a cloud-based platform where you can store, share, and work together with others to write code. Storing your code in a 'repository' on GitHub allows you to: Showcase or share your work.",
    },
    {
      href: "https://aws.amazon.com/",
      imgSrc: Aws,
      imgAlt: "AWS Image",
      description:
        "Amazon web service is an online platform that provides scalable and cost-effective cloud computing solutions.",
    },
    {
      href: "https://azure.microsoft.com/",
      imgSrc: Azure,
      imgAlt: "Azure Image",
      description:
        "Azure, also known as Microsoft Azure, is a cloud computing platform and a suite of cloud services offered by Microsoft.",
    },
    {
      href: "http://appduv5bef.ibmsl.cloud.test.group:8080/",
      imgSrc: Jenkins,
      imgAlt: "Jenkins3 Image",
      description:
        "Jenkins is an open-source CI/CD server that helps automate various stages in software development and DevOps processes.",
    },
    {
      href: "https://www.cloudflare.com/",
      imgSrc: Cloudflare,
      imgAlt: "Cloudflare Image",
      description:
        "Cloudflare is a content delivery network (CDN) and cloud security platform that provides website optimization, security, and performance services.",
    },
    {
      href: "https://www.docker.com/",
      imgSrc: Docker,
      imgAlt: "Docker Image",
      description:
        "Docker is an open platform for developing, shipping, and running applications. Docker enables you to separate your applications from your infrastructure so you can deliver software quickly.",
    },
    {
      href: "https://www.zegocloud.com/",
      imgSrc: Zegocloud,
      imgAlt: "Nexus Image",
      description:
        "Zegocloud is an outstanding software product that delivers seamless and real-time audio and video communication capabilities.",
    },
    {
      href: "https://www.ibm.com/products/urbancode",
      imgSrc: Urbancode,
      imgAlt: "Urbancode Image",
      description:
        "IBM UrbanCode is a tool that helps automate the deployment of applications, databases, and configurations into different environments.",
    },
    {
      href: "https://www.cyberark.com/",
      imgSrc: Cyberark,
      imgAlt: "CyberArk Image",
      description:
        "CyberArk is the utility we use to store passwords for different environments and get access to servers",
    },
  ];

  return (
    <div id="default_elements" className="p-4 bg-[#191919] text-white h-full">
      <div className="intro_title border-b border-whitep p-2">
        <h1 className="text-white text-center text-[25px] ">
          Welcome to Colleague Onboarding Application
        </h1>
      </div>
      <div className="intro_text ">
        <p className="text-white text-center py-3 text-md">
          This Application is developed with intuitivity and efficency at its
          core - if you find any information missing or would like to add
          something please contact Roheel. Hope the application enables users to
          quickly access useful links and information.
        </p>
      </div>
      <div className="grid-container grid grid-cols-3 gap-1 ">
        {welcomeCardsData.map((card, index) => (
          <div
            className="welcomecard bg-[#666c72] rounded-lg p-2 h-[180px] "
            key={index}
          >
            <a
              href={card.href}
              target="_blank"
              className="gridImages relative "
              rel="noopener noreferrer"
            >
              <img
                src={card.imgSrc}
                alt={card.imgAlt}
                className=" h-full m-auto w-[80%] p-4 object-contain "
              />
              <div className="description absolute top-0 left-0 w-full h-full text-center text-white p-4 ">
                <p className="text-white bg-[#666c72] flex justify-center items-center w-full h-full font-bold ">
                  {card.description}
                </p>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Welcome;
