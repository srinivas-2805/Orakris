package com.orakris.erp.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.orakris.erp.entity.Product;
import com.orakris.erp.entity.ProjectEmployee;
import com.orakris.erp.repository.ProductRepository;
import com.orakris.erp.repository.ProjectEmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProjectEmployeeRepository projectEmployeeRepository;

    public List<Product> getAllProducts(String username, boolean isPrivileged) {
        List<Product> allProducts = productRepository.findAll().stream()
                .filter(p -> p.getDeleted() == null || !"true".equalsIgnoreCase(p.getDeleted()))
                .collect(Collectors.toList());

        if (isPrivileged) {
            return allProducts;
        }

        List<ProjectEmployee> assignments = projectEmployeeRepository.findByUserUsername(username);
        Set<Long> assignedProductIds = assignments.stream()
                .map(ProjectEmployee::getProject)
                .filter(proj -> proj != null && !proj.isDeleted() && proj.getProduct() != null)
                .map(proj -> proj.getProduct().getId())
                .collect(Collectors.toSet());

        return allProducts.stream()
                .filter(p -> assignedProductIds.contains(p.getId()) || isManagerOfProduct(p.getManager_id(), username))
                .collect(Collectors.toList());
    }

    public Product createProduct(Product product) {
        product.setDeleted("false");
        return productRepository.save(product);
    }

    public Product editProduct(Long id, Product productDetails) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));

        product.setProductname(productDetails.getProductname());
        product.setBudget(productDetails.getBudget());
        product.setManager_id(productDetails.getManager_id());
        product.setDescription(productDetails.getDescription());
        product.setStatus(productDetails.getStatus());
        product.setClientName(productDetails.getClientName());
        return productRepository.save(product);
    }

    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found"));
        product.setDeleted("true");
        productRepository.save(product);
    }

    private boolean isManagerOfProduct(JsonNode managerIdNode, String username) {
        if (managerIdNode == null || managerIdNode.isNull()) {
            return false;
        }
        if (managerIdNode.isArray()) {
            for (JsonNode node : managerIdNode) {
                if (node.asText().equals(username)) {
                    return true;
                }
            }
        } else if (managerIdNode.isTextual()) {
            return managerIdNode.asText().equals(username);
        }
        return false;
    }
}
