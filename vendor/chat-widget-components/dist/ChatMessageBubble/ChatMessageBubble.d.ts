import React from "react";
import "./ChatMessageBubble.scss";
export declare type MessageOwnership = "mine" | "others";
export interface Props {
    readonly owner: MessageOwnership;
    readonly hasTail?: boolean;
}
declare const ChatMessageBubble: (props: React.PropsWithChildren<Props>) => JSX.Element;
export default ChatMessageBubble;
