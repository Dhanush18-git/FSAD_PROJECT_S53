package com.eams.dto;

import com.eams.entity.User;

public class UserDto {
    private Long id;
    private String name;
    private String email;
    private String role;
    private StudentDto student;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public StudentDto getStudent() { return student; }
    public void setStudent(StudentDto student) { this.student = student; }

    public static UserDto fromEntity(User user) {
        if (user == null) return null;
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole().name());
        
        if (user.getStudent() != null) {
            StudentDto sdto = new StudentDto();
            sdto.setId(user.getStudent().getId());
            sdto.setRollNumber(user.getStudent().getRollNumber());
            sdto.setDepartment(user.getStudent().getDepartment());
            sdto.setYear(user.getStudent().getYear());
            sdto.setPhone(user.getStudent().getPhone());
            sdto.setBio(user.getStudent().getBio());
            dto.setStudent(sdto);
        }
        return dto;
    }
}

class StudentDto {
    private Long id;
    private String rollNumber;
    private String department;
    private String year;
    private String phone;
    private String bio;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getRollNumber() { return rollNumber; }
    public void setRollNumber(String rollNumber) { this.rollNumber = rollNumber; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getYear() { return year; }
    public void setYear(String year) { this.year = year; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
}
