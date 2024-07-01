import React, { useState } from "react";
import { InstallBtn, ModalContent, ModalOverlay, RocketImg, CloseButton } from "./styles";
import Link from "next/link";

const Modal = ({ onClose }) => {
  const [launch, setLaunch] = useState(false);

  const handleLaunch = () => {
    setLaunch(true);
    setTimeout(onClose, 600);
  };

  return (
    <>
      <ModalOverlay>
        <ModalContent>
          <CloseButton onClick={onClose}>&times;</CloseButton>
          <RocketImg src="/rocket2.svg" alt="Rocket Icon" launch={launch} />
          <h2>Begin Your Experience</h2>
          <Link href="https://app.dollarapp.me/">
            <InstallBtn onClick={handleLaunch}>Launch Now!</InstallBtn>
          </Link>
        </ModalContent>
      </ModalOverlay>
    </>
  );
};

export default Modal;