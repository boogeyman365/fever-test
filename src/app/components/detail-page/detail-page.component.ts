import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { PetService } from '../../core/services/pet.service';
import { HealthStatus, Pet, PetKind } from '../../core/models/pet.model';
import { calculateHealth } from '../../core/utils/pet-utils';
import { takeUntil } from 'rxjs';
import { UnsubscribeDestroy } from '../../core/utils/unsubscribe-destroy';

@Component({
  selector: 'app-detail-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail-page.component.html',
  styleUrls: ['./detail-page.component.scss']
})
export class DetailPageComponent extends UnsubscribeDestroy implements OnInit {
  pet?: Pet;
  loading = true;
  showLives = false;
  health?: HealthStatus;

  constructor(
    private route: ActivatedRoute,
    private petService: PetService
  ) {
    super();
  }

  ngOnInit() {
    this.loadInitialData();
  }

  /**
   * Load initial data
   */
  loadInitialData() {
    const petId = Number(this.route.snapshot.paramMap.get('id'));
    if (petId) {
      this.petService.getPetById(petId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (!data) {
            this.loading = false;
            return;
          }
          this.pet = data;
          this.showLives = data.kind === PetKind.CAT;
          this.health = calculateHealth(data);
          this.loading = false;
        },
        error: () => this.loading = false
      });
    }
  }

  /**
   * Get health class
   * @param {HealthStatus} health The health status
   * @returns {string} The class name
   */
  getHealthClass(health?: HealthStatus) {
    switch (health) {
      case HealthStatus.HEALTHY: return 'healthy fw-bold';
      case HealthStatus.VERY_HEALTHY: return 'very-healthy fw-bold';
      case HealthStatus.UNHEALTHY: return 'unhealthy fw-bold';
      default: return '';
    }
  }

  /**
   * Get kind icon
   * @param {string} kind kind of pet
   * @returns {string} The icon url
   */
  getKindIcon(kind?: string): string {
    if (!kind) return '';
    switch (kind) {
      case 'cat': return '/images/cat.png';
      case 'dog': return '/images/dog.png';
      default: return '';
    }
  }

  /**
   * Handle image error to set default image
   * @param {Event} event
   */
  onImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = '/images/not-found.jpg';
  }

  goBack() {
    window.history.back();
  }
}
