/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Alert(props) {
  return (
    <div
      css={css`
        /* ค่ากลาง (Base Styles) */
        display: flex;
        align-items: center;
        gap: 16px;
        width: 650px;
        height: 76px;
        padding: 0 24px;
        border-radius: 10px;
        color: #444444;
        font-size: 20px;
        font-weight: 700;
        box-sizing: border-box;

        /* ค่าเฉพาะตัวที่รับมาจาก Props */
        background-color: ${props.bgColor};
      `}
    >
      <img
        src={props.icon}
        alt="alert icon"
        css={css`
          width: 24px;
          height: 24px;
        `}
      />
      <span>{props.text}</span>
    </div>
  );
}

export default Alert;
