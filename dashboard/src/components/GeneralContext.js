import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = React.createContext({
  openOrderWindow: (uid, mode, price) => {},
  closeOrderWindow: () => {},
  refreshData: () => {},
  refreshKey: 0,
});

export const GeneralContextProvider = (props) => {
  const [order, setOrder] = useState(null); // { uid, mode, price }
  const [refreshKey, setRefreshKey] = useState(0);

  const openOrderWindow = (uid, mode = "BUY", price = 0) => {
    setOrder({ uid, mode, price });
  };

  const closeOrderWindow = () => setOrder(null);

  const refreshData = () => setRefreshKey((k) => k + 1);

  return (
    <GeneralContext.Provider
      value={{ openOrderWindow, closeOrderWindow, refreshData, refreshKey }}
    >
      {props.children}
      {order && (
        <BuyActionWindow
          key={`${order.uid}-${order.mode}`}
          uid={order.uid}
          mode={order.mode}
          defaultPrice={order.price}
        />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;