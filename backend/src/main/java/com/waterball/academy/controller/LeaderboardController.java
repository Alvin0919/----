package com.waterball.academy.controller;

import com.waterball.academy.domain.User;
import com.waterball.academy.repository.UserRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/leaderboard")
public class LeaderboardController {
    private final UserRepository userRepository;

    public LeaderboardController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/semester")
    public List<LeaderboardEntry> getSemesterLeaderboard() {
        List<User> topUsers = userRepository.findTop10ByOrderByExpDesc();
        return mapToLeaderboardEntries(topUsers, false);
    }

    @GetMapping("/weekly")
    public List<LeaderboardEntry> getWeeklyLeaderboard() {
        List<User> topUsers = userRepository.findTop10ByOrderByWeeklyExpDesc();
        return mapToLeaderboardEntries(topUsers, true);
    }

    private List<LeaderboardEntry> mapToLeaderboardEntries(List<User> users, boolean isWeekly) {
        // In a real app, we would calculate rank properly handling ties
        // Here we just use the index + 1
        java.util.concurrent.atomic.AtomicInteger rank = new java.util.concurrent.atomic.AtomicInteger(1);

        return users.stream()
                .map(user -> new LeaderboardEntry(
                        rank.getAndIncrement(),
                        user.getNickname() != null ? user.getNickname() : "User " + user.getId(),
                        "初級工程師", // Placeholder title
                        user.getLevel(),
                        isWeekly ? (user.getWeeklyExp() != null ? user.getWeeklyExp() : 0) : user.getExp(),
                        user.getNickname() != null && !user.getNickname().isEmpty()
                                ? user.getNickname().substring(0, 1).toUpperCase()
                                : "U"))
                .collect(Collectors.toList());
    }

    // DTO
    public static class LeaderboardEntry {
        private int rank;
        private String name;
        private String title;
        private int level;
        private int score;
        private String avatar;

        public LeaderboardEntry(int rank, String name, String title, int level, int score, String avatar) {
            this.rank = rank;
            this.name = name;
            this.title = title;
            this.level = level;
            this.score = score;
            this.avatar = avatar;
        }

        public int getRank() {
            return rank;
        }

        public String getName() {
            return name;
        }

        public String getTitle() {
            return title;
        }

        public int getLevel() {
            return level;
        }

        public int getScore() {
            return score;
        }

        public String getAvatar() {
            return avatar;
        }
    }
}
