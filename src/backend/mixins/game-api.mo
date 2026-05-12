import Common "../types/common";
import Types "../types/game";
import GameLib "../lib/game";
import List "mo:core/List";

mixin (state : { var weeks : List.List<Types.WeekStatus> }) {
  /// Returns the full game state: which weeks are unlocked and per-song completion/score info
  public query func getGameState() : async Types.GameState {
    GameLib.toGameState(state.weeks);
  };

  /// Records that the player beat a song in story mode; updates best score and unlocks next week if applicable
  public func recordSongComplete(weekId : Common.WeekId, songIndex : Common.SongIndex, score : Common.Score) : async () {
    state.weeks := GameLib.recordCompletion(state.weeks, weekId, songIndex, score);
  };

  /// Dev utility: resets all progress to initial state
  public func resetProgress() : async () {
    state.weeks := GameLib.reset();
  };
};
