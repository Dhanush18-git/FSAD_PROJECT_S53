package com.eams.controller;

import com.eams.dto.ApiResponse;
import com.eams.entity.Achievement;
import com.eams.repository.AchievementRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/achievements")
public class AchievementController {

    private final AchievementRepository achievementRepository;

    public AchievementController(AchievementRepository achievementRepository) {
        this.achievementRepository = achievementRepository;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Achievement>>> getAllAchievements() {
        return ResponseEntity.ok(new ApiResponse<List<Achievement>>(true, "Achievements retrieved", achievementRepository.findAll()));
    }
}
