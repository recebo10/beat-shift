import Common "common";

module {
  /// Completion status for a single song
  public type SongStatus = {
    beaten : Bool;
    bestScore : Common.Score;
  };

  /// Status for all 3 songs within a week
  public type WeekStatus = {
    unlocked : Bool;
    songs : [SongStatus];
  };

  /// Full game state returned to the frontend
  public type GameState = {
    weeks : [WeekStatus];
  };
};
