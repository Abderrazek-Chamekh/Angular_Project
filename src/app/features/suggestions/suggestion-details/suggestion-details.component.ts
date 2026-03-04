import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent implements OnInit {

  suggestion: Suggestion | undefined;
  suggestionId: number = 0;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private suggestionService: SuggestionService
  ) {}

  ngOnInit(): void {
    this.suggestionId = Number(this.activatedRoute.snapshot.params['id']);
    this.suggestionService.getSuggestionById(this.suggestionId).subscribe({
      next: (data) => this.suggestion = data,
      error: (err) => console.error('Erreur chargement détails:', err)
    });
  }

  goBackToList(): void {
    this.router.navigate(['/suggestions']);
  }

  goToUpdate(): void {
    this.router.navigate(['/suggestions/edit', this.suggestionId]);
  }

  deleteSuggestion(): void {
    this.suggestionService.deleteSuggestion(this.suggestionId).subscribe({
      next: () => this.router.navigate(['/suggestions']),
      error: (err) => console.error('Erreur suppression:', err)
    });
  }
}