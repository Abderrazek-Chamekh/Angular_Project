import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Suggestion } from '../../../models/suggestion';
import { SuggestionService } from '../suggestion.service';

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
    this.suggestions = this.suggestionService.getSuggestions();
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
    this.suggestionService.likeSuggestion(suggestion);
  }

  addToFavorites(suggestion: Suggestion): void {
    alert(`"${suggestion.title}" ajouté aux favoris !`);
  }

  goToForm(): void {
    this.router.navigate(['/suggestions/add']);
  }
}