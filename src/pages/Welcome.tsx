import { useNavigate } from "react-router-dom";
import MandalaLoader from "@/components/MandalaLoader";

const Welcome = () => {
  const navigate = useNavigate();
  return <MandalaLoader onComplete={() => navigate("/portfolio")} />;
};

export default Welcome;
