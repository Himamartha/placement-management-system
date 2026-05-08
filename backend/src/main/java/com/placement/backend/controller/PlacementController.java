package com.placement.backend.controller;

import com.placement.backend.model.Company;
import com.placement.backend.model.PlacementSchedule;
import com.placement.backend.model.Student;
import com.placement.backend.model.User;
import com.placement.backend.store.InMemoryStore;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class PlacementController {

    private final InMemoryStore store;

    public PlacementController(InMemoryStore store) {
        this.store = store;
    }

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        if (user.getUsername() == null || user.getPassword() == null || user.getRole() == null) {
            return ResponseEntity.badRequest().body(message("Fill all fields"));
        }
        boolean success = store.register(user);
        if (!success) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(message("Username already exists"));
        }
        return ResponseEntity.ok(user);
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        User found = store.login(user.getUsername(), user.getPassword());
        if (found == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(message("Invalid credentials"));
        }
        return ResponseEntity.ok(found);
    }

    @PostMapping("/students")
    public ResponseEntity<Student> addStudent(@RequestBody Student student) {
        return ResponseEntity.ok(store.addStudent(student));
    }

    @GetMapping("/students")
    public ResponseEntity<List<Student>> searchStudents(@RequestParam(value = "query", required = false) String query) {
        if (query == null || query.trim().isEmpty()) {
            return ResponseEntity.ok(store.getStudents());
        }
        return ResponseEntity.ok(store.searchStudents(query));
    }

    @GetMapping("/students/{hallticketNo}/certificate")
    public ResponseEntity<?> downloadCertificate(@PathVariable String hallticketNo) {
        Student student = store.getStudentByHallticket(hallticketNo);
        if (student == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(message("Student not found"));
        }
        byte[] data = store.decodeCertificate(student.getCertificateContentBase64());
        if (data == null || data.length == 0) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(message("Certificate not available"));
        }

        String fileName = student.getCertificateName() == null ? "certificate.bin" : student.getCertificateName();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + fileName + "\"")
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(data);
    }

    @PostMapping("/schedules")
    public ResponseEntity<PlacementSchedule> addSchedule(@RequestBody PlacementSchedule schedule) {
        return ResponseEntity.ok(store.addSchedule(schedule));
    }

    @PostMapping("/companies")
    public ResponseEntity<Company> addCompany(@RequestBody Company company) {
        return ResponseEntity.ok(store.addCompany(company));
    }

    private Map<String, String> message(String text) {
        Map<String, String> map = new HashMap<>();
        map.put("message", text);
        return map;
    }
}
