import { MoreHoriz, BarChartOutlined } from "@mui/icons-material";
import { Tooltip, Grow } from "@mui/material";
import ButtonActions from "./WatchButtonsAction";

export default function WatchActions({ uid }) {
  return (
    <span className="actions">
      <span>
        <Tooltip
          title="Buy(B)"
          placement="top"
          arrow
          TransistionComponents={Grow}
        >
          <button
            className="buy"
            data-bs-toggle="modal"
            data-bs-target="#BuyModal"
            onClick={ButtonActions}
          >
            Buy
          </button>
        </Tooltip>
        <Tooltip
          title="Sell(S)"
          placement="top"
          arrow
          TransistionComponents={Grow}
        >
          <button
            className="sell"
            data-bs-toggle="modal"
            data-bs-target="#ModalSell"
          >
            Sell
          </button>
        </Tooltip>
        <Tooltip
          title="Analytics(A)"
          placement="top"
          arrow
          TransistionComponents={Grow}
        >
          <button className="action">
            <BarChartOutlined className="icon" />
          </button>
        </Tooltip>
        <Tooltip
          title="More"
          placement="top"
          arrow
          TransistionComponents={Grow}
        >
          <button className="action">
            <MoreHoriz className="icon" />
          </button>
        </Tooltip>
      </span>
    </span>
  );
}
