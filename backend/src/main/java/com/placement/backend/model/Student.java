package com.placement.backend.model;

public class Student {
    private String name;
    private String hallticketNo;
    private String qualification;
    private String course;
    private String year;
    private String college;
    private String certificateName;
    private String certificateContentBase64;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getHallticketNo() {
        return hallticketNo;
    }

    public void setHallticketNo(String hallticketNo) {
        this.hallticketNo = hallticketNo;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public String getYear() {
        return year;
    }

    public void setYear(String year) {
        this.year = year;
    }

    public String getCollege() {
        return college;
    }

    public void setCollege(String college) {
        this.college = college;
    }

    public String getCertificateName() {
        return certificateName;
    }

    public void setCertificateName(String certificateName) {
        this.certificateName = certificateName;
    }

    public String getCertificateContentBase64() {
        return certificateContentBase64;
    }

    public void setCertificateContentBase64(String certificateContentBase64) {
        this.certificateContentBase64 = certificateContentBase64;
    }
}
