import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SuggestionService } from '../../../core/services/suggestion.service';

@Component({
  selector: 'app-suggestion-form',
  templateUrl: './suggestion-form.component.html',
  styleUrls: ['./suggestion-form.component.css']
})
export class SuggestionFormComponent implements OnInit {

  suggestionForm!: FormGroup;
  isEditMode: boolean = false;
  suggestionId: number = 0;

  categories: string[] = [
    'Infrastructure et bâtiments',
    'Technologie et services numériques',
    'Restauration et cafétéria',
    'Hygiène et environnement',
    'Transport et mobilité',
    'Activités et événements',
    'Sécurité',
    'Communication interne',
    'Accessibilité',
    'Autre'
  ];

  today: string = new Date().toLocaleDateString('fr-FR');

  constructor(
    private fb: FormBuilder,
    private suggestionService: SuggestionService,
    private router: Router,
    private actR: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.suggestionForm = this.fb.group({
      title: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.pattern('^[A-Z][a-zA-Z]*$')
      ]],
      description: ['', [
        Validators.required,
        Validators.minLength(30)
      ]],
      category: ['', Validators.required],
      date: [{ value: this.today, disabled: true }],
      status: [{ value: 'en attente', disabled: true }]
    });

    // Check if edit mode
    this.suggestionId = Number(this.actR.snapshot.params['id']);
    if (this.suggestionId) {
      this.isEditMode = true;
      this.suggestionService.getSuggestionById(this.suggestionId).subscribe({
        next: (data) => this.suggestionForm.patchValue(data),
        error: (err) => console.error('Erreur chargement:', err)
      });
    }
  }

  get title() { return this.suggestionForm.get('title'); }
  get description() { return this.suggestionForm.get('description'); }
  get category() { return this.suggestionForm.get('category'); }

  onSubmit(): void {
    if (this.suggestionForm.invalid) return;

    const suggestionData = {
      id: this.suggestionId || 0,
      title: this.title!.value,
      description: this.description!.value,
      category: this.category!.value,
      date: new Date(),
      status: 'en_attente',
      nbLikes: 0
    };

    if (this.isEditMode) {
      this.suggestionService.updateSuggestion(suggestionData).subscribe({
        next: () => this.router.navigate(['/suggestions']),
        error: (err) => console.error('Erreur mise à jour:', err)
      });
    } else {
      this.suggestionService.addSuggestion(suggestionData).subscribe({
        next: () => this.router.navigate(['/suggestions']),
        error: (err) => console.error('Erreur ajout:', err)
      });
    }
  }
}