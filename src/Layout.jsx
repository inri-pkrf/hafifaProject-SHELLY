import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import bgHome from "./assets/image/background.jpg";

export default function Layout({ children }) {
  const location = useLocation();
  const [style, setStyle] = useState({});

  useEffect(() => {
    const styles = {
      "/": {
        backgroundImage: `url(${bgHome})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      },
      "/list": {
        backgroundColor: "#FEDFEE",
         backgroundSize: "cover",
      },
    };

    setStyle(styles[location.pathname] || { backgroundColor: "#ffc8e8" });
  }, [location.pathname]);

  return (
    <div style={{ minHeight: "110vh", minWidth: "100%", ...style }}>
      {children}
    </div>
  );
}


