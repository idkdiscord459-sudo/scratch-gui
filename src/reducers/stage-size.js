import {STAGE_DISPLAY_SIZES} from '../lib/layout-constants.js';
import {isPhoneMode} from '../lib/tw-phone-mode';

const SET_STAGE_SIZE = 'scratch-gui/StageSize/SET_STAGE_SIZE';

const initialState = {
    // TW: phones start with the small stage so there is room for the code area
    stageSize: isPhoneMode() ? STAGE_DISPLAY_SIZES.small : STAGE_DISPLAY_SIZES.full
};

const reducer = function (state, action) {
    if (typeof state === 'undefined') state = initialState;
    switch (action.type) {
    case SET_STAGE_SIZE:
        return {
            stageSize: action.stageSize
        };
    default:
        return state;
    }
};

const setStageSize = function (stageSize) {
    return {
        type: SET_STAGE_SIZE,
        stageSize: stageSize
    };
};

export {
    reducer as default,
    initialState as stageSizeInitialState,
    setStageSize
};
