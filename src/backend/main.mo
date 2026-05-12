import Types "types/game";
import GameLib "lib/game";
import GameApi "mixins/game-api";
import List "mo:core/List";

actor {
  let state = {
    var weeks : List.List<Types.WeekStatus> = GameLib.defaultState();
  };

  include GameApi(state);
};
