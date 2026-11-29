import React from 'react';

function getTailSvgPath(owner) {
    if (owner === "others") {
        return "m 80 0 v 240 h -60 c 40 -40 60 -160 60 -240";
    }
    return "m 0 0 v 240 h 60 c -40 -40 -60 -160 -60 -240";
}
function getTailSvg(owner) {
    return (React.createElement("svg", { className: "chat-text-bubble__tail", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 80 240" },
        React.createElement("path", { d: getTailSvgPath(owner), fill: "currentColor" })));
}
var ChatMessageBubble = function (props) {
    return (React.createElement("div", { className: "chat-text-bubble " + (props.owner === "mine" ? "chat-text-bubble--mine" : "chat-text-bubble--others") },
        (props.hasTail) && getTailSvg(props.owner),
        props.children));
};

export { ChatMessageBubble };
//# sourceMappingURL=index.es.js.map
