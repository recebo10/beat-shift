import Common "../types/common";
import Types "../types/game";
import List "mo:core/List";
import Nat "mo:core/Nat";

module {
  public let TOTAL_WEEKS : Nat = 3;
  public let SONGS_PER_WEEK : Nat = 3;

  let unbeatenSongs : [Types.SongStatus] = [
    { beaten = false; bestScore = 0 },
    { beaten = false; bestScore = 0 },
    { beaten = false; bestScore = 0 },
  ];

  /// Returns a fresh default game state (Week 1 unlocked, all songs unbeaten)
  public func defaultState() : List.List<Types.WeekStatus> {
    List.tabulate<Types.WeekStatus>(
      TOTAL_WEEKS,
      func(i) {
        { unlocked = i == 0; songs = unbeatenSongs };
      },
    );
  };

  /// Converts internal List state to the shared GameState type
  public func toGameState(weeks : List.List<Types.WeekStatus>) : Types.GameState {
    { weeks = weeks.toArray() };
  };

  /// Records a song completion: marks it beaten, updates best score, unlocks next week when applicable
  /// Returns the updated weeks list
  public func recordCompletion(
    weeks : List.List<Types.WeekStatus>,
    weekId : Common.WeekId,
    songIndex : Common.SongIndex,
    score : Common.Score,
  ) : List.List<Types.WeekStatus> {
    let updated = weeks.clone();
    // Update the target song in the target week
    let week = updated.at(weekId);
    let newSongs = week.songs.mapEntries(
      func(song, idx) {
        if (idx == songIndex) {
          { beaten = true; bestScore = Nat.max(song.bestScore, score) };
        } else { song };
      },
    );
    let updatedWeek : Types.WeekStatus = { week with songs = newSongs };
    updated.put(weekId, updatedWeek);
    // Unlock next week if all 3 songs are now beaten
    let allBeaten = newSongs.all(func(s : Types.SongStatus) : Bool { s.beaten });
    if (allBeaten) {
      let nextId = weekId + 1;
      if (nextId < updated.size()) {
        let nextWeek = updated.at(nextId);
        updated.put(nextId, { nextWeek with unlocked = true });
      };
    };
    updated;
  };

  /// Resets all progress back to the default initial state
  public func reset() : List.List<Types.WeekStatus> {
    defaultState();
  };
};
