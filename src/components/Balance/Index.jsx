import styles from "./balance.module.css";

import { Button } from "../Button";
import { IconWallet } from "../icons";
import { BalanceItem } from "../BalanceItem/Index";

export const Balance = () => {
  const items = [
    { bank: "Anybank", balance: 1200 },
    { bank: "Bytebank", balance: 800 },
    { bank: "Switch Bank", balance: 1800 },
  ];

  return (
    <>
      <ul className={styles.list}>
        {items.map((item, index) => {
          return (
            <li key={index}>
              <BalanceItem item={item} />
            </li>
          );
        })}
      </ul>

      <div className={styles.actions}>
        <Button>
          <IconWallet /> Adicionar conta
        </Button>
      </div>
    </>
  );
};
