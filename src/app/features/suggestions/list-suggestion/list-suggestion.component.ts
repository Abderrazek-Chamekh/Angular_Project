import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent implements OnInit {

  suggestions: Suggestion[] = [];
  searchText: string = '';

  constructor(
    private suggestionService: SuggestionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSuggestions();
  }

  loadSuggestions(): void {
    this.suggestionService.getSuggestionsList().subscribe({
      next: (data) => this.suggestions = data,
      error: (err) => console.error('Erreur chargement suggestions:', err)
    });
  }

  get filteredSuggestions(): Suggestion[] {
    const text = this.searchText.toLowerCase().trim();
    if (!text) return this.suggestions;
    return this.suggestions.filter(s =>
      s.title.toLowerCase().includes(text) ||
      s.category.toLowerCase().includes(text)
    );
  }

  likeSuggestion(suggestion: Suggestion): void {
    this.suggestionService.updateLikes(suggestion).subscribe({
      next: () => this.loadSuggestions(),
      error: (err) => console.error('Erreur like:', err)
    });
  }

  deleteSuggestion(id: number): void {
    this.suggestionService.deleteSuggestion(id).subscribe({
      next: () => this.loadSuggestions(),
      error: (err) => console.error('Erreur suppression:', err)
    });
  }

  addToFavorites(suggestion: Suggestion): void {
    alert(`"${suggestion.title}" ajouté aux favoris !`);
  }

  goToForm(): void {
    this.router.navigate(['/suggestions/add']);
  }
}