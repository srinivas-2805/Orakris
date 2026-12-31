package com.orakris.erp.controller;

import com.orakris.erp.dto.ProjectDto;
import com.orakris.erp.entity.Product;
import com.orakris.erp.entity.Project;
import com.orakris.erp.service.ProductService;
import com.orakris.erp.service.ProjectService;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/product")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private ProjectService projectService;

    @GetMapping("/getAllProducts")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<Product>> getAllProducts(Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String username = userDetails.getUsername();
        boolean isPrivileged = authentication.getAuthorities().stream()
                .anyMatch(a -> {
                    String auth = a.getAuthority();
                    return auth.equals("ROLE_ADMIN") || auth.equals("ROLE_SUPERADMIN") ||
                            auth.equals("ADMIN") || auth.equals("SUPERADMIN");
                });

        return ResponseEntity.ok(productService.getAllProducts(username, isPrivileged));
    }

    // works for both create and edit - using same id for edit , no id for create
    @PostMapping("/createProduct")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<Product> createProduct(@Valid @RequestBody Product product) {
        return ResponseEntity.status(HttpStatus.CREATED).body(productService.createProduct(product));
    }

    @DeleteMapping("/deleteProduct/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPERADMIN')")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/{productId}/projects")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<ProjectDto>> getProjectsByProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(projectService.getProjectsByProductId(productId));
    }

    @GetMapping("/{productId}/users")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<List<com.orakris.erp.dto.UserResponseDto>> getUsersByProduct(@PathVariable Long productId) {
        return ResponseEntity.ok(projectService.getUsersByProductId(productId));
    }

    @GetMapping("/projects/{projectId}")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN', 'SUPERADMIN')")
    public ResponseEntity<ProjectDto> getProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(projectService.getProjectById(projectId));
    }
}
