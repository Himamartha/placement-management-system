package com.placement.backend.store;

import com.placement.backend.model.Company;
import com.placement.backend.model.PlacementSchedule;
import com.placement.backend.model.Student;
import com.placement.backend.model.User;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.Base64;
import java.util.List;
import java.util.Locale;
import java.util.stream.Collectors;

@Component
public class InMemoryStore {
    private final List<User> users = new ArrayList<>();
    private final List<Student> students = new ArrayList<>();
    private final List<PlacementSchedule> schedules = new ArrayList<>();
    private final List<Company> companies = new ArrayList<>();

    public synchronized boolean register(User user) {
        boolean exists = users.stream().anyMatch(u -> u.getUsername().equalsIgnoreCase(user.getUsername()));
        if (exists) {
            return false;
        }
        users.add(user);
        return true;
    }

    public synchronized User login(String username, String password) {
        return users.stream()
                .filter(u -> u.getUsername().equalsIgnoreCase(username) && u.getPassword().equals(password))
                .findFirst()
                .orElse(null);
    }

    public synchronized Student addStudent(Student student) {
        students.add(student);
        return student;
    }

    public synchronized List<Student> getStudents() {
        return new ArrayList<>(students);
    }

    public synchronized List<Student> searchStudents(String query) {
        String q = query == null ? "" : query.toLowerCase(Locale.ROOT);
        return students.stream().filter(s ->
                        (s.getName() != null && s.getName().toLowerCase(Locale.ROOT).contains(q)) ||
                        (s.getHallticketNo() != null && s.getHallticketNo().toLowerCase(Locale.ROOT).contains(q)))
                .collect(Collectors.toList());
    }

    public synchronized Student getStudentByHallticket(String hallticketNo) {
        if (hallticketNo == null) {
            return null;
        }
        return students.stream()
                .filter(s -> s.getHallticketNo() != null && s.getHallticketNo().equalsIgnoreCase(hallticketNo))
                .findFirst()
                .orElse(null);
    }

    public byte[] decodeCertificate(String base64) {
        if (base64 == null || base64.trim().isEmpty()) {
            return null;
        }
        return Base64.getDecoder().decode(base64);
    }

    public synchronized PlacementSchedule addSchedule(PlacementSchedule schedule) {
        schedules.add(schedule);
        return schedule;
    }

    public synchronized Company addCompany(Company company) {
        companies.add(company);
        return company;
    }
}
