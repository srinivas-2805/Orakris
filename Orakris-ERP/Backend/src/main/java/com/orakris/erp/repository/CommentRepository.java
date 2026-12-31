package com.orakris.erp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.orakris.erp.entity.Comments;

public interface CommentRepository extends JpaRepository<Comments,Long> {

    List<Comments> findAllByTaskTaskId(Long taskId);



}
