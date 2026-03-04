import { Injectable } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Injectable({
  providedIn: 'root'
})
export class SuggestionService {

  private suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Ameliorer WiFi',
      description: 'Le réseau WiFi est souvent instable dans les salles de cours, il faudrait améliorer la couverture réseau.',
      category: 'Technologie et services numériques',
      date: new Date('2025-10-01'),
      status: 'en_attente',
      nbLikes: 5
    }
  ];

  getSuggestions(): Suggestion[] {
    return this.suggestions;
  }

  getSuggestionById(id: number): Suggestion | undefined {
    return this.suggestions.find(s => s.id === id);
  }

  addSuggestion(suggestion: Suggestion): void {
    suggestion.id = this.suggestions.length > 0
      ? Math.max(...this.suggestions.map(s => s.id)) + 1
      : 1;
    this.suggestions.push(suggestion);
  }

  likeSuggestion(suggestion: Suggestion): void {
    suggestion.nbLikes++;
  }
}