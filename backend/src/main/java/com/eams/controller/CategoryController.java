package com.eams.controller;

import com.eams.dto.ApiResponse;
import com.eams.entity.Category;
import com.eams.repository.CategoryRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryRepository categoryRepository;

    public CategoryController(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Category>>> getAllCategories() {
        return ResponseEntity.ok(new ApiResponse<List<Category>>(true, "Categories retrieved", categoryRepository.findAll()));
    }
}
