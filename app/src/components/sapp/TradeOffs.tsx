import {
  SquadTitle,
  SquadsContainer,
  TradeOffCard,
  TraderCards,
} from "@/styles/sapp-styles/traderHeader-styles";
import Image from "next/image";
import React from "react";

const TradeOffs = () => {
  return (
    <SquadsContainer>
      <SquadTitle>
        Trade-Offs <Image src="/Crystal.svg" height={17} width={15} alt="" />{" "}
      </SquadTitle>
      <TraderCards>
        <TradeOffCard>
            <Image src="" height={50} width={50} alt="" />

        </TradeOffCard>
      </TraderCards>
    </SquadsContainer>
  );
};

export default TradeOffs;
